import { Pool } from 'pg';

const schema = `
  CREATE TABLE IF NOT EXISTS customer_requests (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('demo', 'trial')),
    created_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL,
    payload JSONB NOT NULL
  );
  CREATE INDEX IF NOT EXISTS customer_requests_created_at_idx ON customer_requests (created_at DESC);
  CREATE INDEX IF NOT EXISTS customer_requests_type_status_idx ON customer_requests (type, status);
  CREATE TABLE IF NOT EXISTS notification_outbox (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL REFERENCES customer_requests(id) ON DELETE CASCADE,
    kind TEXT NOT NULL CHECK (kind IN ('customer_confirmation', 'internal_alert')),
    recipient TEXT NOT NULL,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    sent_at TIMESTAMPTZ
  );
  CREATE INDEX IF NOT EXISTS notification_outbox_status_created_idx ON notification_outbox (status, created_at);
`;

function mapRequest(row) {
  if (!row) return null;
  return { id: row.id, type: row.type, createdAt: row.created_at, ...row.payload, status: row.status };
}

function mapNotification(row) {
  return {
    id: row.id,
    requestId: row.request_id,
    kind: row.kind,
    recipient: row.recipient,
    subject: row.subject,
    body: row.body,
    status: row.status,
    createdAt: row.created_at,
    sentAt: row.sent_at,
  };
}

export async function createRequestRepository({ databaseUrl = process.env.DATABASE_URL } = {}) {
  if (!databaseUrl) throw new Error('DATABASE_URL must be configured before the request API can start.');
  const pool = new Pool({ connectionString: databaseUrl, max: 10 });
  await pool.query(schema);

  return {
    async create(record, notifications = []) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const { id, type, createdAt, status, ...payload } = record;
        const result = await client.query(
          `INSERT INTO customer_requests (id, type, created_at, status, payload)
           VALUES ($1, $2, $3, $4, $5::jsonb)
           RETURNING id, type, created_at, status, payload`,
          [id, type, createdAt, status, JSON.stringify(payload)],
        );
        for (const notification of notifications) {
          await client.query(
            `INSERT INTO notification_outbox (id, request_id, kind, recipient, subject, body)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [notification.id, id, notification.kind, notification.recipient, notification.subject, notification.body],
          );
        }
        await client.query('COMMIT');
        return mapRequest(result.rows[0]);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    },

    async getById(id) {
      const result = await pool.query(
        'SELECT id, type, created_at, status, payload FROM customer_requests WHERE id = $1',
        [id],
      );
      return mapRequest(result.rows[0]);
    },

    async list({ type, status, limit, offset }) {
      const conditions = [];
      const values = [];
      if (type) { values.push(type); conditions.push(`type = $${values.length}`); }
      if (status) { values.push(status); conditions.push(`status = $${values.length}`); }
      const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const count = await pool.query(`SELECT COUNT(*)::integer AS total FROM customer_requests ${where}`, values);
      values.push(limit, offset);
      const result = await pool.query(
        `SELECT id, type, created_at, status, payload FROM customer_requests ${where}
         ORDER BY created_at DESC, id DESC LIMIT $${values.length - 1} OFFSET $${values.length}`,
        values,
      );
      return { requests: result.rows.map(mapRequest), total: count.rows[0].total };
    },

    async updateStatus(id, status) {
      const result = await pool.query(
        `UPDATE customer_requests SET status = $2 WHERE id = $1
         RETURNING id, type, created_at, status, payload`,
        [id, status],
      );
      return mapRequest(result.rows[0]);
    },

    async importLegacy(record) {
      const { id, type, createdAt, status, ...payload } = record;
      const result = await pool.query(
        `INSERT INTO customer_requests (id, type, created_at, status, payload)
         VALUES ($1, $2, $3, $4, $5::jsonb)
         ON CONFLICT (id) DO NOTHING`,
        [id, type, createdAt, status, JSON.stringify(payload)],
      );
      return result.rowCount === 1;
    },

    async listQueuedNotifications(limit = 50) {
      const result = await pool.query(
        `SELECT id, request_id, kind, recipient, subject, body, status, created_at, sent_at
         FROM notification_outbox WHERE status = 'queued' ORDER BY created_at, id LIMIT $1`,
        [limit],
      );
      return result.rows.map(mapNotification);
    },

    async markNotificationSent(id) {
      await pool.query(`UPDATE notification_outbox SET status = 'sent', sent_at = NOW() WHERE id = $1`, [id]);
    },

    async markNotificationFailed(id) {
      await pool.query(`UPDATE notification_outbox SET status = 'failed' WHERE id = $1`, [id]);
    },

    async close() { await pool.end(); },
  };
}
