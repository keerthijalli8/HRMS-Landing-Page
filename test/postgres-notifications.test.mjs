import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { Pool } from 'pg';
import { test } from 'node:test';
import { createApiServer } from '../server/app.mjs';
import { createRequestRepository } from '../server/storage.mjs';
import { loadEmailProvider, processQueuedNotifications, runNotificationBatch } from '../server/send-notifications.mjs';

const databaseUrl = process.env.TEST_DATABASE_URL;

function createMockSmtp() {
  const messages = [];
  const server = createServer((socket) => {
    socket.setEncoding('utf8');
    let buffer = '';
    let receivingData = false;
    let messageLines = [];
    socket.write('220 mock SMTP ready\r\n');
    socket.on('data', (chunk) => {
      buffer += chunk;
      let newline;
      while ((newline = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, newline).replace(/\r$/, '');
        buffer = buffer.slice(newline + 1);
        if (receivingData) {
          if (line === '.') {
            receivingData = false;
            messages.push(messageLines.join('\n'));
            messageLines = [];
            socket.write('250 queued by test SMTP\r\n');
          } else {
            messageLines.push(line.startsWith('..') ? line.slice(1) : line);
          }
        } else if (/^(EHLO|HELO)\b/i.test(line)) socket.write('250 mock.smtp.test\r\n');
        else if (/^DATA\b/i.test(line)) { receivingData = true; socket.write('354 send message\r\n'); }
        else if (/^QUIT\b/i.test(line)) { socket.write('221 closing\r\n'); socket.end(); }
        else socket.write('250 ok\r\n');
      }
    });
  });
  server.listen(0, '127.0.0.1');
  return { server, messages, ready: once(server, 'listening') };
}

test('SMTP outbox delivery, no-config behavior, safe schema upgrades, and 1+3 retries', { skip: !databaseUrl && 'Set TEST_DATABASE_URL to run the isolated PostgreSQL notification test.' }, async () => {
  const schemaName = `hrms_notify_test_${randomUUID().replaceAll('-', '')}`;
  const admin = new Pool({ connectionString: databaseUrl });
  let repository;
  let mock;
  let provider;
  let testPool;
  let apiServer;
  try {
    await admin.query(`CREATE SCHEMA "${schemaName}"`);
    const scoped = new URL(databaseUrl);
    scoped.searchParams.set('options', `-c search_path=${schemaName}`);
    testPool = new Pool({ connectionString: scoped.toString() });
    await testPool.query(`
      CREATE TABLE customer_requests (
        id TEXT PRIMARY KEY, type TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL,
        status TEXT NOT NULL, payload JSONB NOT NULL
      );
      CREATE TABLE notification_outbox (
        id TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES customer_requests(id) ON DELETE CASCADE,
        kind TEXT NOT NULL, recipient TEXT NOT NULL, subject TEXT NOT NULL, body TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'queued', created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), sent_at TIMESTAMPTZ
      );
      INSERT INTO customer_requests (id, type, created_at, status, payload)
        VALUES ('legacy-request', 'trial', NOW(), 'Pending Setup', '{"workEmail":"legacy@example.test"}');
      INSERT INTO notification_outbox (id, request_id, kind, recipient, subject, body, status)
        VALUES ('legacy-notification', 'legacy-request', 'customer_confirmation', 'legacy@example.test', 'Legacy', 'Retained', 'failed');
    `);
    repository = await createRequestRepository({ databaseUrl: scoped.toString(), claimLeaseSeconds: 1 });
    const upgraded = await testPool.query('SELECT status, attempt_count FROM notification_outbox WHERE id = $1', ['legacy-notification']);
    assert.deepEqual(upgraded.rows[0], { status: 'failed', attempt_count: 0 });
    const rerunMigration = await createRequestRepository({ databaseUrl: scoped.toString() });
    await rerunMigration.close();

    let claimCalls = 0;
    const missingProvider = await loadEmailProvider({ EMAIL_PROVIDER_MODULE: './server/emailProvider.mjs' });
    assert.ok(missingProvider.missing.includes('SMTP_HOST'));
    const notConfigured = await runNotificationBatch({
      repository: { async claimQueuedNotifications() { claimCalls++; return []; } },
      provider: missingProvider,
      logger: { warn: (message) => assert.match(message, /remain queued; no attempts were used/) },
    });
    assert.deepEqual(notConfigured, { configured: false, claimed: 0, sent: 0, failed: 0 });
    assert.equal(claimCalls, 0);

    mock = createMockSmtp();
    await mock.ready;
    provider = await loadEmailProvider({
      EMAIL_PROVIDER_MODULE: './server/emailProvider.mjs',
      SMTP_HOST: '127.0.0.1', SMTP_PORT: String(mock.server.address().port), SMTP_SECURE: 'false',
      SMTP_REQUIRE_TLS: 'false', SMTP_FROM: 'noreply@example.test',
    });
    assert.equal(provider.missing, undefined);
    const record = {
      id: randomUUID(), type: 'demo', createdAt: new Date().toISOString(), status: 'Pending Approval',
      fullName: 'SMTP Test Lead', companyName: 'Isolated Test Org', workEmail: 'customer@example.test',
      phoneNumber: '+91 9876543210', preferredDate: '2030-01-15', preferredTimeSlot: '10:30 AM IST',
      productInterest: 'Full HRMS Walkthrough', additionalRequirements: '',
    };
    const notifications = [
      { id: randomUUID(), kind: 'customer_confirmation', recipient: record.workEmail, subject: 'Demo received', body: 'Confirmation for test lead.', html: '<p>Confirmation for test lead.</p>' },
      { id: randomUUID(), kind: 'internal_alert', recipient: 'sales@example.test', subject: 'New demo request', body: 'Internal test alert.', html: '<p>Internal test alert.</p>' },
    ];
    await repository.create(record, notifications);
    const delivered = await processQueuedNotifications({ repository, sendEmail: (notification) => provider.send(notification) });
    assert.deepEqual(delivered, { claimed: 2, sent: 2, failed: 0 });
    assert.equal(mock.messages.length, 2);
    assert.ok(mock.messages.some((message) => message.includes('To: customer@example.test') && message.includes('Confirmation for test lead.')));
    assert.ok(mock.messages.some((message) => message.includes('To: sales@example.test') && message.includes('Internal test alert.')));

    apiServer = createApiServer({ repository, env: { LEAD_NOTIFY_EMAIL: 'sales@example.test' }, logger: { error() {} } });
    apiServer.listen(0, '127.0.0.1');
    await once(apiServer, 'listening');
    const apiUrl = `http://127.0.0.1:${apiServer.address().port}`;
    const demoResponse = await fetch(`${apiUrl}/api/v1/demo-requests`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
        fullName: 'Database Demo Lead', companyName: 'Database Test Co', workEmail: 'database-demo@example.test',
        phoneNumber: '+91 9876543210', preferredDate: '2030-01-15', preferredTimeSlot: '10:30 AM IST',
        productInterest: 'Full HRMS Walkthrough', additionalRequirements: '',
      }),
    });
    const trialResponse = await fetch(`${apiUrl}/api/v1/trial-requests`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
        fullName: 'Database Trial Lead', companyName: 'Database Test Co', workEmail: 'database-trial@example.test',
        teamSize: '11–50 employees', plan: 'Professional',
      }),
    });
    assert.equal(demoResponse.status, 201);
    assert.equal(trialResponse.status, 201);
    const createdIds = [(await demoResponse.json()).data.id, (await trialResponse.json()).data.id];
    for (const [index, id] of createdIds.entries()) {
      const row = await repository.getById(id);
      assert.equal(row.type, index === 0 ? 'demo' : 'trial');
      const queued = await testPool.query(
        'SELECT kind, recipient, subject, body, html_body FROM notification_outbox WHERE request_id = $1 ORDER BY kind',
        [id],
      );
      assert.equal(queued.rows.length, 2);
      assert.ok(queued.rows.some((item) => item.kind === 'customer_confirmation' && item.recipient === row.workEmail));
      assert.ok(queued.rows.some((item) => item.kind === 'internal_alert' && item.recipient === 'sales@example.test'));
      assert.ok(queued.rows.every((item) => item.html_body.includes('Technomold HRMS') && item.body.length > 20));
    }
    const emailFailure = await processQueuedNotifications({
      repository,
      sendEmail: async () => { throw new Error('mock SMTP failure'); },
      logger: { error() {} },
    });
    assert.deepEqual(emailFailure, { claimed: 4, sent: 0, failed: 4 });
    assert.equal((await repository.getById(createdIds[0])).workEmail, 'database-demo@example.test');
    assert.equal((await fetch(`${apiUrl}/api/health`)).status, 200);
    await new Promise((resolve, reject) => apiServer.close((error) => error ? reject(error) : resolve()));
    apiServer = undefined;

    const concurrentRecord = { ...record, id: randomUUID(), workEmail: 'concurrent@example.test' };
    const concurrentJobs = Array.from({ length: 8 }, (_, index) => ({
      id: randomUUID(), kind: 'internal_alert', recipient: `worker-${index}@example.test`,
      subject: `Worker ${index}`, body: `Concurrent worker notification ${index}.`, html: '<p>Worker test.</p>',
    }));
    await repository.create(concurrentRecord, concurrentJobs);
    const concurrentlySent = [];
    const workerResults = await Promise.all([1, 2].map(() => processQueuedNotifications({
      repository, limit: 4,
      sendEmail: async (notification) => { await delay(25); concurrentlySent.push(notification.id); },
      logger: { error() {} },
    })));
    assert.deepEqual(workerResults.map((result) => result.sent).sort(), [4, 4]);
    assert.equal(concurrentlySent.length, 8);
    assert.equal(new Set(concurrentlySent).size, 8);

    const crashRecord = { ...record, id: randomUUID(), workEmail: 'crash-recovery@example.test' };
    const crashJob = { id: randomUUID(), kind: 'customer_confirmation', recipient: crashRecord.workEmail, subject: 'Recovery', body: 'Worker crash recovery.', html: '<p>Recovery</p>' };
    await repository.create(crashRecord, [crashJob]);
    const abandoned = await repository.claimQueuedNotifications(1);
    assert.equal(abandoned.length, 1);
    assert.equal(abandoned[0].attemptCount, 1);
    await delay(1_100);
    const recovered = await processQueuedNotifications({ repository, sendEmail: async () => {}, logger: { error() {} } });
    assert.equal(recovered.sent, 1);
    const recoveredState = await testPool.query('SELECT status, attempt_count FROM notification_outbox WHERE id = $1', [crashJob.id]);
    assert.deepEqual(recoveredState.rows[0], { status: 'sent', attempt_count: 2 });

    const retryRecord = { ...record, id: randomUUID(), workEmail: 'retry@example.test' };
    const [retryNotification] = [{
      id: randomUUID(), kind: 'customer_confirmation', recipient: retryRecord.workEmail,
      subject: 'Retry test', body: 'Failure and retry test.', html: '<p>Failure and retry test.</p>',
    }];
    await repository.create(retryRecord, [retryNotification]);
    for (let attempt = 1; attempt <= 4; attempt++) {
      if (attempt > 1) await testPool.query('UPDATE notification_outbox SET next_attempt_at = NOW() WHERE id = $1', [retryNotification.id]);
      const failed = await processQueuedNotifications({
        repository,
        sendEmail: async () => { throw new Error('mock SMTP temporary failure'); },
        logger: { error() {} },
      });
      assert.deepEqual(failed, { claimed: 1, sent: 0, failed: 1 });
      const state = await testPool.query('SELECT status, attempt_count FROM notification_outbox WHERE id = $1', [retryNotification.id]);
      assert.equal(state.rows[0].attempt_count, attempt);
      assert.equal(state.rows[0].status, attempt === 4 ? 'failed' : 'queued');
    }
    assert.deepEqual(await repository.claimQueuedNotifications(), []);

    const finalCrashRecord = { ...record, id: randomUUID(), workEmail: 'final-crash@example.test' };
    const finalCrashJob = {
      id: randomUUID(), kind: 'customer_confirmation', recipient: finalCrashRecord.workEmail,
      subject: 'Final crash test', body: 'Final attempt crash.', html: '<p>Final attempt crash.</p>',
    };
    await repository.create(finalCrashRecord, [finalCrashJob]);
    for (let attempt = 1; attempt <= 4; attempt++) {
      if (attempt > 1) await testPool.query('UPDATE notification_outbox SET next_attempt_at = NOW() WHERE id = $1', [finalCrashJob.id]);
      const claim = await repository.claimQueuedNotifications(1);
      assert.equal(claim[0]?.id, finalCrashJob.id);
    }
    await testPool.query('UPDATE notification_outbox SET next_attempt_at = NOW() WHERE id = $1', [finalCrashJob.id]);
    assert.deepEqual(await repository.claimQueuedNotifications(1), []);
    const exhausted = await testPool.query('SELECT status, attempt_count FROM notification_outbox WHERE id = $1', [finalCrashJob.id]);
    assert.deepEqual(exhausted.rows[0], { status: 'failed', attempt_count: 4 });

    const disconnectedRepository = await createRequestRepository({ databaseUrl: scoped.toString() });
    await disconnectedRepository.close();
    apiServer = createApiServer({ repository: disconnectedRepository, logger: { error() {} } });
    apiServer.listen(0, '127.0.0.1');
    await once(apiServer, 'listening');
    const disconnectedUrl = `http://127.0.0.1:${apiServer.address().port}`;
    const databaseFailure = await fetch(`${disconnectedUrl}/api/v1/trial-requests`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
        fullName: 'Database Failure', companyName: 'Database Test Co', workEmail: 'database-failure@example.test',
        teamSize: '11–50 employees', plan: 'Professional',
      }),
    });
    assert.equal(databaseFailure.status, 500);
    assert.deepEqual(await databaseFailure.json(), { error: 'Unable to process your request right now.' });
    assert.equal((await fetch(`${disconnectedUrl}/api/health`)).status, 200);
    await new Promise((resolve, reject) => apiServer.close((error) => error ? reject(error) : resolve()));
    apiServer = undefined;
  } finally {
    if (apiServer?.listening) await new Promise((resolve) => apiServer.close(resolve));
    provider?.close?.();
    mock?.server.close();
    await repository?.close();
    await testPool?.end();
    await admin.query(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE`);
    await admin.end();
  }
});
