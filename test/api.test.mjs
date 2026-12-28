import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, test } from 'node:test';
import { createApiServer } from '../server/app.mjs';
import { resetRateLimits } from '../server/rateLimit.mjs';

const servers = new Set();
after(async () => Promise.all([...servers].map(closeServer)));

function memoryRepository(seed = []) {
  const records = new Map(seed.map((record) => [record.id, structuredClone(record)]));
  const notifications = new Map();
  return {
    records,
    notifications,
    async create(record, queued = []) {
      records.set(record.id, structuredClone(record));
      for (const item of queued) notifications.set(item.id, structuredClone({ ...item, requestId: record.id, status: 'queued' }));
    },
    async getById(id) { return structuredClone(records.get(id) || null); },
    async list({ type, status, limit, offset }) {
      const selected = [...records.values()]
        .filter((record) => !type || record.type === type)
        .filter((record) => !status || record.status === status)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(offset, offset + limit);
      const total = [...records.values()].filter((record) => (!type || record.type === type) && (!status || record.status === status)).length;
      return { requests: structuredClone(selected), total };
    },
    async updateStatus(id, status) {
      const updated = { ...records.get(id), status };
      records.set(id, updated);
      return structuredClone(updated);
    },
  };
}

async function startApi({ repository = memoryRepository(), env = {}, logger = { error() {} } } = {}) {
  resetRateLimits();
  const server = createApiServer({ repository, env, logger });
  servers.add(server);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { server, repository, baseUrl: `http://127.0.0.1:${server.address().port}` };
}

async function closeServer(server) {
  if (!servers.has(server)) return;
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  servers.delete(server);
}

async function withApi(options, run) {
  const api = await startApi(options);
  try { await run(api); } finally { await closeServer(api.server); }
}

const futureDate = () => {
  const today = todayIST();
  const [year, month, day] = today.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
};
const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const yesterdayIST = () => {
  const [year, month, day] = todayIST().split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day - 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
};
const demoPayload = (extra = {}) => ({
  fullName: 'API Test Demo', companyName: 'Test Company', workEmail: 'demo@example.test',
  phoneNumber: '+91 9876543210', preferredDate: futureDate(), preferredTimeSlot: '10:30 AM IST',
  productInterest: 'Full HRMS Walkthrough', additionalRequirements: 'Automated API test', ...extra,
});
const trialPayload = (extra = {}) => ({
  fullName: 'API Test Trial', companyName: 'Test Company', workEmail: 'trial@example.test',
  teamSize: '11–50 employees', plan: 'Professional', ...extra,
});
const sendJson = (baseUrl, path, body, headers = {}) => fetch(`${baseUrl}${path}`, {
  method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body),
});

test('health, valid demo and trial requests, correct fields, and queued confirmations', async () => {
  await withApi({ env: { LEAD_NOTIFY_EMAIL: 'sales@example.test' } }, async ({ baseUrl, repository }) => {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok' });

    for (const [path, payload, type, status] of [
      ['/api/v1/demo-requests', demoPayload({ workEmail: 'demo-check@example.test' }), 'demo', 'Pending Approval'],
      ['/api/v1/trial-requests', trialPayload({ workEmail: 'trial-check@example.test' }), 'trial', 'Pending Setup'],
    ]) {
      const response = await sendJson(baseUrl, path, payload);
      assert.equal(response.status, 201);
      const result = (await response.json()).data;
      assert.equal(result.status, status);
      assert.equal(result.notificationsQueued, 2);
      const saved = repository.records.get(result.id);
      assert.equal(saved.type, type);
      assert.equal(saved.workEmail, payload.workEmail);
      assert.equal(saved.companyName, payload.companyName);
      assert.equal([...repository.records.keys()].filter((id) => id === result.id).length, 1);
      const queued = [...repository.notifications.values()].filter((item) => item.requestId === result.id);
      assert.equal(queued.length, 2);
      assert.ok(queued.some((item) => item.kind === 'customer_confirmation' && item.recipient === payload.workEmail));
      assert.ok(queued.some((item) => item.kind === 'internal_alert' && item.recipient === 'sales@example.test'));
    }
  });
});

test('date validation rejects impossible, past, and untruncated overlong dates plus passed IST slots', async (t) => {
  const fixedToday = todayIST();
  t.mock.timers.enable({ apis: ['Date'], now: new Date(`${fixedToday}T06:00:00.000Z`) });
  try {
    await withApi({}, async ({ baseUrl }) => {
      for (const [label, date, slot] of [
        ['impossible calendar date', '2099-99-99', '03:00 PM IST'],
        ['past date', yesterdayIST(), '03:00 PM IST'],
        ['overlong date suffix', '2030-01-15oops', '03:00 PM IST'],
        ['passed IST slot', fixedToday, '10:30 AM IST'],
      ]) {
        const response = await sendJson(baseUrl, '/api/v1/demo-requests', demoPayload({ preferredDate: date, preferredTimeSlot: slot }));
        assert.equal(response.status, 400, `${label} should return 400`);
      }
    });
  } finally { t.mock.timers.reset(); }
});

test('invalid demo and trial fields return 400', async () => {
  await withApi({}, async ({ baseUrl }) => {
    const demoCases = [
      {}, demoPayload({ fullName: 123 }), demoPayload({ workEmail: 'bad@invalid' }),
      demoPayload({ phoneNumber: 'phone' }), demoPayload({ preferredTimeSlot: '08:00 AM IST' }),
      demoPayload({ productInterest: 'Unknown Product' }),
    ];
    for (const payload of demoCases) assert.equal((await sendJson(baseUrl, '/api/v1/demo-requests', payload)).status, 400);
  });
  await withApi({}, async ({ baseUrl }) => {
    const trialCases = [
      {}, trialPayload({ fullName: ['not text'] }), trialPayload({ workEmail: 'bad@invalid' }),
      trialPayload({ plan: 'Free Forever' }), trialPayload({ teamSize: 'a few' }),
    ];
    for (const payload of trialCases) assert.equal((await sendJson(baseUrl, '/api/v1/trial-requests', payload)).status, 400);
  });
});

test('broken JSON, null, array, and oversized request bodies return 400 or 413', async () => {
  await withApi({}, async ({ baseUrl }) => {
    const endpoint = '/api/v1/trial-requests';
    assert.equal((await sendJson(baseUrl, endpoint, '{broken')).status, 400);
    assert.equal((await sendJson(baseUrl, endpoint, 'null')).status, 400);
    assert.equal((await sendJson(baseUrl, endpoint, '[]')).status, 400);
    const oversized = await sendJson(baseUrl, endpoint, JSON.stringify({ filler: 'x'.repeat(17_000) }));
    assert.equal(oversized.status, 413);
  });
});

test('unknown routes and wrong methods return 404', async () => {
  await withApi({}, async ({ baseUrl }) => {
    assert.equal((await fetch(`${baseUrl}/api/unknown`)).status, 404);
    assert.equal((await fetch(`${baseUrl}/api/v1/demo-requests`)).status, 404);
    assert.equal((await fetch(`${baseUrl}/api/health`, { method: 'POST' })).status, 404);
  });
});

test('the 11th request is limited and forwarding headers are ignored unless TRUST_PROXY is enabled', async () => {
  await withApi({ env: { TRUST_PROXY: 'false' } }, async ({ baseUrl }) => {
    for (let index = 1; index <= 10; index++) {
      const response = await sendJson(baseUrl, '/api/v1/trial-requests', {}, {
        'x-forwarded-for': `198.51.100.${index}`, 'x-real-ip': `203.0.113.${index}`,
      });
      assert.equal(response.status, 400);
    }
    assert.equal((await sendJson(baseUrl, '/api/v1/trial-requests', {}, {
      'x-forwarded-for': '192.0.2.44', 'x-real-ip': '192.0.2.44',
    })).status, 429);
  });

  await withApi({ env: { TRUST_PROXY: 'true' } }, async ({ baseUrl }) => {
    for (let index = 1; index <= 10; index++) {
      assert.equal((await sendJson(baseUrl, '/api/v1/trial-requests', {}, { 'x-real-ip': '203.0.113.70' })).status, 400);
    }
    assert.equal((await sendJson(baseUrl, '/api/v1/trial-requests', {}, { 'x-real-ip': '203.0.113.70' })).status, 429);
    assert.equal((await sendJson(baseUrl, '/api/v1/trial-requests', {}, { 'x-real-ip': '203.0.113.71' })).status, 400);
  });
});

test('request management requires a configured bearer key, lists filters, and updates status', async () => {
  const repository = memoryRepository();
  await withApi({ repository, env: { ADMIN_API_KEY: 'test-only-admin-key' } }, async ({ baseUrl }) => {
    const createdResponse = await sendJson(baseUrl, '/api/v1/demo-requests', demoPayload());
    const created = (await createdResponse.json()).data;
    assert.equal((await fetch(`${baseUrl}/api/v1/requests`)).status, 401);
    const auth = { authorization: 'Bearer test-only-admin-key' };
    const listResponse = await fetch(`${baseUrl}/api/v1/requests?type=demo&limit=10`, { headers: auth });
    assert.equal(listResponse.status, 200);
    const listed = (await listResponse.json()).data;
    assert.equal(listed.total, 1);
    assert.equal(listed.requests[0].id, created.id);
    const updatedResponse = await fetch(`${baseUrl}/api/v1/requests/${created.id}`, {
      method: 'PATCH', headers: { ...auth, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Approved' }),
    });
    assert.equal(updatedResponse.status, 200);
    assert.equal((await updatedResponse.json()).data.status, 'Approved');
    const invalidStatus = await fetch(`${baseUrl}/api/v1/requests/${created.id}`, {
      method: 'PATCH', headers: { ...auth, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Setup' }),
    });
    assert.equal(invalidStatus.status, 400);
  });
});

test('CORS allows only the configured origin, including OPTIONS', async () => {
  const allowedOrigin = 'https://landing.example.test';
  await withApi({ env: { CORS_ORIGIN: allowedOrigin } }, async ({ baseUrl }) => {
    const allowed = await fetch(`${baseUrl}/api/health`, { headers: { origin: allowedOrigin } });
    assert.equal(allowed.headers.get('access-control-allow-origin'), allowedOrigin);
    const denied = await fetch(`${baseUrl}/api/health`, { headers: { origin: 'https://attacker.example.test' } });
    assert.equal(denied.headers.get('access-control-allow-origin'), null);
    const headers = { origin: allowedOrigin, 'access-control-request-method': 'PATCH', 'access-control-request-headers': 'authorization,content-type' };
    const goodPreflight = await fetch(`${baseUrl}/api/v1/requests`, { method: 'OPTIONS', headers });
    assert.equal(goodPreflight.status, 204);
    assert.equal(goodPreflight.headers.get('access-control-allow-origin'), allowedOrigin);
    const badPreflight = await fetch(`${baseUrl}/api/v1/requests`, { method: 'OPTIONS', headers: { ...headers, origin: 'https://attacker.example.test' } });
    assert.equal(badPreflight.headers.get('access-control-allow-origin'), null);
  });
});

test('simultaneous requests are saved as distinct records', async () => {
  await withApi({}, async ({ baseUrl, repository }) => {
    const responses = await Promise.all(Array.from({ length: 8 }, (_, index) => sendJson(
      baseUrl, '/api/v1/trial-requests', trialPayload({ workEmail: `parallel-${index}@example.test` }),
    )));
    assert.ok(responses.every((response) => response.status === 201));
    assert.equal(repository.records.size, 8);
    assert.equal(new Set([...repository.records.values()].map((record) => record.workEmail)).size, 8);
  });
});

test('storage failures return a generic 500 and keep the API healthy', async () => {
  const repository = memoryRepository();
  repository.create = async () => { throw new Error('database details must not leak'); };
  const logged = [];
  await withApi({ repository, logger: { error: (...args) => logged.push(args) } }, async ({ baseUrl }) => {
    const response = await sendJson(baseUrl, '/api/v1/trial-requests', trialPayload());
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: 'Unable to process your request right now.' });
    assert.equal((await fetch(`${baseUrl}/api/health`)).status, 200);
    assert.deepEqual(logged, [['Request API operation failed.']]);
  });
});
