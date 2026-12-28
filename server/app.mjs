import { randomUUID, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { isRateLimited } from './rateLimit.mjs';
import { readBody, validateDemo, validateTrial } from './validation.mjs';

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body));
};

function matchesAdminKey(req, apiKey) {
  if (!apiKey) return false;
  const match = (req.headers.authorization || '').match(/^Bearer (.+)$/i);
  if (!match) return false;
  const provided = Buffer.from(match[1]);
  const expected = Buffer.from(apiKey);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

function makeNotifications(record, leadNotifyEmail) {
  const notifications = [{
    id: randomUUID(),
    kind: 'customer_confirmation',
    recipient: record.workEmail,
    subject: record.type === 'demo' ? 'We received your demo request' : 'We received your trial request',
    body: `Hello ${record.fullName},\n\nWe received your ${record.type} request for ${record.companyName}. Its current status is ${record.status}. Our team will follow up with the next steps.\n\nTechnomold HRMS`,
  }];
  if (leadNotifyEmail) notifications.push({
    id: randomUUID(),
    kind: 'internal_alert',
    recipient: leadNotifyEmail,
    subject: `New ${record.type} request: ${record.companyName}`,
    body: `A ${record.type} request was submitted by ${record.fullName} (${record.workEmail}) for ${record.companyName}. Status: ${record.status}.`,
  });
  return notifications;
}

function validStatus(type, status) {
  if (type === 'demo') return ['Pending Approval', 'Approved', 'Rejected'].includes(status);
  return ['Pending Setup', 'Setup', 'Rejected'].includes(status);
}

export function createApiServer({ repository, env = process.env, logger = console }) {
  const allowedOrigin = env.CORS_ORIGIN || '';
  const trustProxy = env.TRUST_PROXY === 'true';
  const adminApiKey = env.ADMIN_API_KEY || '';
  const leadNotifyEmail = env.LEAD_NOTIFY_EMAIL || '';

  return createServer(async (req, res) => {
    const origin = req.headers.origin;
    if (allowedOrigin && origin === allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, Accept');
    }
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    if (req.method === 'GET' && pathname === '/api/health') return send(res, 200, { status: 'ok' });

    const isCreate = req.method === 'POST' && ['/api/v1/demo-requests', '/api/v1/trial-requests'].includes(pathname);
    const isList = req.method === 'GET' && pathname === '/api/v1/requests';
    const statusMatch = pathname.match(/^\/api\/v1\/requests\/([^/]+)$/);
    const isUpdate = req.method === 'PATCH' && Boolean(statusMatch);
    if (!isCreate && !isList && !isUpdate) return send(res, 404, { error: 'Endpoint not found.' });
    if (isCreate && isRateLimited(req, trustProxy)) return send(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });

    try {
      if (isList || isUpdate) {
        if (!adminApiKey) return send(res, 503, { error: 'Request management is not configured.' });
        if (!matchesAdminKey(req, adminApiKey)) return send(res, 401, { error: 'Authentication is required.' });
      }

      if (isList) {
        const type = url.searchParams.get('type') || '';
        const status = url.searchParams.get('status') || '';
        const limit = Number(url.searchParams.get('limit') || 50);
        const offset = Number(url.searchParams.get('offset') || 0);
        if (type && !['demo', 'trial'].includes(type)) return send(res, 400, { error: 'Type must be demo or trial.' });
        if (!Number.isInteger(limit) || limit < 1 || limit > 100 || !Number.isInteger(offset) || offset < 0) {
          return send(res, 400, { error: 'Limit must be 1–100 and offset must be a non-negative integer.' });
        }
        return send(res, 200, { data: await repository.list({ type, status, limit, offset }) });
      }

      if (isUpdate) {
        const body = await readBody(req);
        if (!body || typeof body !== 'object' || Array.isArray(body) || Object.getPrototypeOf(body) !== Object.prototype || typeof body.status !== 'string') {
          return send(res, 400, { error: 'A request status is required.' });
        }
        const id = decodeURIComponent(statusMatch[1]);
        const existing = await repository.getById(id);
        if (!existing) return send(res, 404, { error: 'Request not found.' });
        if (!validStatus(existing.type, body.status)) return send(res, 400, { error: 'That status is not valid for this request type.' });
        return send(res, 200, { data: await repository.updateStatus(id, body.status) });
      }

      const body = await readBody(req);
      if (body === null || typeof body !== 'object' || Array.isArray(body) || Object.getPrototypeOf(body) !== Object.prototype) {
        throw Object.assign(new Error('Request body must be a JSON object.'), { status: 400 });
      }
      const type = pathname.endsWith('demo-requests') ? 'demo' : 'trial';
      const data = type === 'demo' ? validateDemo(body) : validateTrial(body);
      const record = { id: randomUUID(), type, createdAt: new Date().toISOString(), ...data };
      const notifications = makeNotifications(record, leadNotifyEmail);
      await repository.create(record, notifications);
      return send(res, 201, { data: { id: record.id, status: record.status, createdAt: record.createdAt, notificationsQueued: notifications.length } });
    } catch (error) {
      if (error.status) return send(res, error.status, { error: error.message });
      logger.error?.('Request API operation failed.');
      return send(res, 500, { error: 'Unable to process your request right now.' });
    }
  });
}
