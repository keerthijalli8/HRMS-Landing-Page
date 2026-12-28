import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { after, test } from 'node:test';

const projectRoot = resolve(import.meta.dirname, '..');
const serverEntry = resolve(projectRoot, 'server/index.mjs');
const tempRoot = await mkdtemp(join(tmpdir(), 'technomold-api-test-'));
const childProcesses = new Set();

after(async () => {
  await Promise.all([...childProcesses].map(stopServer));
  await rm(tempRoot, { recursive: true, force: true });
});

async function freePort() {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();
  await new Promise((resolveClose, rejectClose) => server.close((error) => error ? rejectClose(error) : resolveClose()));
  return port;
}

async function startServer(name, options = {}) {
  const port = options.port ?? await freePort();
  const dataFile = options.dataFile ?? join(tempRoot, `${name}.jsonl`);
  const env = {
    ...process.env,
    API_PORT: String(port),
    REQUESTS_FILE: dataFile,
    TRUST_PROXY: options.trustProxy ? 'true' : 'false',
    CORS_ORIGIN: options.corsOrigin ?? '',
  };
  if (options.testNow) {
    env.API_TEST_NOW = options.testNow;
    env.NODE_OPTIONS = `${env.NODE_OPTIONS ? `${env.NODE_OPTIONS} ` : ''}--import=${pathToFileURL(resolve(projectRoot, 'test-support/freeze-clock.mjs')).href}`;
  }
  const child = spawn(process.execPath, [serverEntry], { cwd: projectRoot, env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.output = '';
  child.stdout.on('data', (chunk) => { child.output += chunk; });
  child.stderr.on('data', (chunk) => { child.output += chunk; });
  childProcesses.add(child);
  child.once('exit', () => childProcesses.delete(child));
  const baseUrl = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 8_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`API exited during startup: ${child.output}`);
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.status === 200) return { child, baseUrl, dataFile, port };
    } catch { /* Wait for the listener. */ }
    await delay(40);
  }
  await stopServer(child);
  throw new Error(`API did not become healthy: ${child.output}`);
}

async function stopServer(child) {
  if (!childProcesses.has(child)) return;
  child.kill();
  await Promise.race([once(child, 'exit'), delay(2_000)]);
  childProcesses.delete(child);
}

async function withServer(name, options, run) {
  const instance = await startServer(name, options);
  try { await run(instance); } finally { await stopServer(instance.child); }
}

const tomorrowIST = () => {
  const now = new Date();
  const dateText = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const [year, month, day] = dateText.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, '0')}-${String(next.getUTCDate()).padStart(2, '0')}`;
};

const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const yesterdayIST = () => {
  const [year, month, day] = todayIST().split('-').map(Number);
  const prev = new Date(Date.UTC(year, month - 1, day - 1));
  return `${prev.getUTCFullYear()}-${String(prev.getUTCMonth() + 1).padStart(2, '0')}-${String(prev.getUTCDate()).padStart(2, '0')}`;
};

const demoRequest = (overrides = {}) => ({
  fullName: 'API Test Demo',
  companyName: 'Test Company',
  workEmail: 'demo@example.test',
  phoneNumber: '+91 9876543210',
  preferredDate: tomorrowIST(),
  preferredTimeSlot: '10:30 AM IST',
  productInterest: 'Full HRMS Walkthrough',
  additionalRequirements: 'Automated API test',
  ...overrides,
});

const trialRequest = (overrides = {}) => ({
  fullName: 'API Test Trial',
  companyName: 'Test Company',
  workEmail: 'trial@example.test',
  teamSize: '11–50 employees',
  plan: 'Professional',
  ...overrides,
});

async function sendJson(baseUrl, path, body, headers = {}) {
  return fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function assertBadRequests(baseUrl, path, cases) {
  for (const [label, body] of cases) {
    const response = await sendJson(baseUrl, path, body);
    assert.equal(response.status, 400, `${label} should return 400, got ${response.status}`);
  }
}

test('health, valid requests, exact saved fields, and persistence across restart', async () => {
  const name = 'valid-persistence';
  const first = await startServer(name);
  try {
    const health = await fetch(`${first.baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok' });

    const demo = demoRequest({ workEmail: 'demo-persist@example.test' });
    const trial = trialRequest({ workEmail: 'trial-persist@example.test' });
    const demoResponse = await sendJson(first.baseUrl, '/api/v1/demo-requests', demo);
    const trialResponse = await sendJson(first.baseUrl, '/api/v1/trial-requests', trial);
    assert.equal(demoResponse.status, 201);
    assert.equal(trialResponse.status, 201);
    assert.equal((await demoResponse.json()).data.status, 'Pending Approval');
    assert.equal((await trialResponse.json()).data.status, 'Pending Setup');

    const storedBeforeRestart = (await readFile(first.dataFile, 'utf8')).trim().split('\n').map(JSON.parse);
    assert.equal(storedBeforeRestart.length, 2);
    assert.deepEqual(storedBeforeRestart[0], {
      id: storedBeforeRestart[0].id,
      type: 'demo',
      createdAt: storedBeforeRestart[0].createdAt,
      ...demo,
      status: 'Pending Approval',
    });
    assert.deepEqual(storedBeforeRestart[1], {
      id: storedBeforeRestart[1].id,
      type: 'trial',
      createdAt: storedBeforeRestart[1].createdAt,
      ...trial,
      status: 'Pending Setup',
    });
    assert.equal(new Set(storedBeforeRestart.map((record) => record.workEmail)).size, 2);
  } finally {
    await stopServer(first.child);
  }

  const restarted = await startServer(name, { port: first.port, dataFile: first.dataFile });
  try {
    const records = (await readFile(restarted.dataFile, 'utf8')).trim().split('\n').map(JSON.parse);
    assert.equal(records.length, 2);
    assert.deepEqual(records.map((record) => record.workEmail), ['demo-persist@example.test', 'trial-persist@example.test']);
  } finally {
    await stopServer(restarted.child);
  }
});

test('demo missing fields, wrong types, email, phone, date, time slot, and product interest return 400', async () => {
  await withServer('demo-validation', { testNow: `${todayIST()}T06:00:00.000Z` }, async ({ baseUrl }) => {
    const cases = [
      ['missing fields', {}],
      ['wrong types', demoRequest({ fullName: 123 })],
      ['invalid email', demoRequest({ workEmail: 'bad@invalid' })],
      ['invalid phone', demoRequest({ phoneNumber: 'phone' })],
      ['impossible date', demoRequest({ preferredDate: '2099-99-99' })],
      ['past date', demoRequest({ preferredDate: yesterdayIST() })],
      ['invalid time slot', demoRequest({ preferredTimeSlot: '08:00 AM IST' })],
      ['invalid product interest', demoRequest({ productInterest: 'Unknown Product' })],
      ['passed IST slot', demoRequest({ preferredDate: todayIST(), preferredTimeSlot: '10:30 AM IST' })],
    ];
    await assertBadRequests(baseUrl, '/api/v1/demo-requests', cases);
  });
});

test('trial missing fields, wrong types, invalid email, plan, and team size return 400', async () => {
  await withServer('trial-validation', {}, async ({ baseUrl }) => {
    await assertBadRequests(baseUrl, '/api/v1/trial-requests', [
      ['missing fields', {}],
      ['wrong types', trialRequest({ fullName: ['not', 'text'] })],
      ['invalid email', trialRequest({ workEmail: 'bad@invalid' })],
      ['invalid plan', trialRequest({ plan: 'Free Forever' })],
      ['invalid team size', trialRequest({ teamSize: 'a few' })],
    ]);
  });
});

test('broken JSON, null, arrays, and oversized JSON return 400, 400, 400, and 413', async () => {
  await withServer('body-errors', {}, async ({ baseUrl }) => {
    const endpoint = '/api/v1/trial-requests';
    assert.equal((await sendJson(baseUrl, endpoint, '{broken')).status, 400);
    assert.equal((await sendJson(baseUrl, endpoint, 'null')).status, 400);
    assert.equal((await sendJson(baseUrl, endpoint, '[]')).status, 400);
    const oversized = JSON.stringify({ filler: 'x'.repeat(17_000) });
    const response = await sendJson(baseUrl, endpoint, oversized);
    assert.equal(response.status, 413);
    assert.match((await response.json()).error, /too large/i);
  });
});

test('unknown routes and wrong methods return 404', async () => {
  await withServer('routing', {}, async ({ baseUrl }) => {
    assert.equal((await fetch(`${baseUrl}/api/unknown`)).status, 404);
    assert.equal((await fetch(`${baseUrl}/api/v1/demo-requests`)).status, 404);
    assert.equal((await fetch(`${baseUrl}/api/health`, { method: 'POST' })).status, 404);
  });
});

test('the 11th request is rate limited, and fake forwarding headers do not bypass TRUST_PROXY=false', async () => {
  await withServer('rate-limit-off', { trustProxy: false }, async ({ baseUrl }) => {
    const endpoint = '/api/v1/trial-requests';
    for (let index = 1; index <= 10; index++) {
      const response = await sendJson(baseUrl, endpoint, {}, {
        'x-forwarded-for': `198.51.100.${index}`,
        'x-real-ip': `203.0.113.${index}`,
      });
      assert.equal(response.status, 400, `request ${index} should reach validation before the limit`);
    }
    const eleventh = await sendJson(baseUrl, endpoint, {}, { 'x-forwarded-for': '192.0.2.44', 'x-real-ip': '192.0.2.44' });
    assert.equal(eleventh.status, 429);
  });
});

test('TRUST_PROXY=true keys rate limits by a valid x-real-ip address', async () => {
  await withServer('rate-limit-on', { trustProxy: true }, async ({ baseUrl }) => {
    const endpoint = '/api/v1/trial-requests';
    for (let index = 1; index <= 10; index++) {
      const response = await sendJson(baseUrl, endpoint, {}, { 'x-real-ip': '203.0.113.70' });
      assert.equal(response.status, 400);
    }
    assert.equal((await sendJson(baseUrl, endpoint, {}, { 'x-real-ip': '203.0.113.70' })).status, 429);
    assert.equal((await sendJson(baseUrl, endpoint, {}, { 'x-real-ip': '203.0.113.71' })).status, 400);
  });
});

test('CORS allows only the configured origin on regular and OPTIONS requests', async () => {
  const allowedOrigin = 'https://landing.example.test';
  await withServer('cors', { corsOrigin: allowedOrigin }, async ({ baseUrl }) => {
    const allowed = await fetch(`${baseUrl}/api/health`, { headers: { origin: allowedOrigin } });
    assert.equal(allowed.headers.get('access-control-allow-origin'), allowedOrigin);
    const denied = await fetch(`${baseUrl}/api/health`, { headers: { origin: 'https://attacker.example.test' } });
    assert.equal(denied.headers.get('access-control-allow-origin'), null);

    const preflightHeaders = { origin: allowedOrigin, 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type' };
    const allowedOptions = await fetch(`${baseUrl}/api/v1/demo-requests`, { method: 'OPTIONS', headers: preflightHeaders });
    assert.equal(allowedOptions.status, 204);
    assert.equal(allowedOptions.headers.get('access-control-allow-origin'), allowedOrigin);
    const deniedOptions = await fetch(`${baseUrl}/api/v1/demo-requests`, { method: 'OPTIONS', headers: { ...preflightHeaders, origin: 'https://attacker.example.test' } });
    assert.equal(deniedOptions.status, 204);
    assert.equal(deniedOptions.headers.get('access-control-allow-origin'), null);
  });
});

test('simultaneous valid requests append complete JSONL records', async () => {
  await withServer('concurrent', {}, async ({ baseUrl, dataFile }) => {
    const requests = Array.from({ length: 8 }, (_, index) => sendJson(baseUrl, '/api/v1/trial-requests', trialRequest({
      fullName: `Concurrent Test ${index}`,
      workEmail: `concurrent-${index}@example.test`,
    })));
    const responses = await Promise.all(requests);
    assert.ok(responses.every((response) => response.status === 201));
    const contents = await readFile(dataFile, 'utf8');
    const lines = contents.trim().split('\n');
    assert.equal(lines.length, requests.length);
    const records = lines.map((line) => JSON.parse(line));
    assert.equal(new Set(records.map((record) => record.workEmail)).size, requests.length);
  });
});

test('failed storage returns a generic 500 and the API stays healthy', async () => {
  const blocker = join(tempRoot, 'not-a-directory');
  await writeFile(blocker, 'file blocks this path');
  const invalidParentPath = join(blocker, 'requests.jsonl');
  assert.ok(dirname(invalidParentPath) === blocker);
  await withServer('write-failure', { dataFile: invalidParentPath }, async ({ baseUrl }) => {
    const response = await sendJson(baseUrl, '/api/v1/trial-requests', trialRequest());
    assert.equal(response.status, 500);
    const body = await response.json();
    assert.deepEqual(body, { error: 'Unable to save your request right now.' });
    assert.equal(JSON.stringify(body).includes(blocker), false);
    assert.equal((await fetch(`${baseUrl}/api/health`)).status, 200);
  });
});
