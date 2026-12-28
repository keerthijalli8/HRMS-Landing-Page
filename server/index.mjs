import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { isRateLimited } from './rateLimit.mjs';
import { readBody, validateDemo, validateTrial } from './validation.mjs';
import { saveRequest } from './storage.mjs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function loadEnvFile() {
  let contents;
  try { contents = await readFile(resolve(projectRoot, '.env'), 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return; throw error; }
  for (const line of contents.split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    else value = value.replace(/\s+#.*$/, '');
    process.env[match[1]] = value;
  }
}

await loadEnvFile();

const port = Number(process.env.API_PORT || 5176);
const dataFile = resolve(projectRoot, process.env.REQUESTS_FILE || 'data/requests.jsonl');
const allowedOrigin = process.env.CORS_ORIGIN || '';
const trustProxy = process.env.TRUST_PROXY === 'true';

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body));
};

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (allowedOrigin && origin === allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  }
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const pathname = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`).pathname;
  if (req.method === 'GET' && pathname === '/api/health') return send(res, 200, { status: 'ok' });
  if (req.method !== 'POST' || !['/api/v1/demo-requests', '/api/v1/trial-requests'].includes(pathname)) return send(res, 404, { error: 'Endpoint not found.' });

  if (isRateLimited(req, trustProxy)) return send(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });

  try {
    const body = await readBody(req);
    if (body === null || typeof body !== 'object' || Array.isArray(body) || Object.getPrototypeOf(body) !== Object.prototype) {
      throw Object.assign(new Error('Request body must be a JSON object.'), { status: 400 });
    }
    const data = pathname.endsWith('demo-requests') ? validateDemo(body) : validateTrial(body);
    const record = { id: randomUUID(), type: pathname.endsWith('demo-requests') ? 'demo' : 'trial', createdAt: new Date().toISOString(), ...data };
    await saveRequest(record, dataFile);
    return send(res, 201, { data: { id: record.id, status: record.status, createdAt: record.createdAt } });
  } catch (error) {
    return send(res, error.status || 500, { error: error.status ? error.message : 'Unable to save your request right now.' });
  }
});

server.listen(port, () => console.log(`Technomold request API listening on http://localhost:${port}`));
