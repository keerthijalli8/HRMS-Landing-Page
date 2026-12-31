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
    html_body TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed')),
    attempt_count INTEGER NOT NULL DEFAULT 0 CHECK (attempt_count BETWEEN 0 AND 4),
    next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_error TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    sent_at TIMESTAMPTZ
  );
  ALTER TABLE notification_outbox ADD COLUMN IF NOT EXISTS attempt_count INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE notification_outbox ADD COLUMN IF NOT EXISTS next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
  ALTER TABLE notification_outbox ADD COLUMN IF NOT EXISTS last_error TEXT;
  ALTER TABLE notification_outbox ADD COLUMN IF NOT EXISTS html_body TEXT NOT NULL DEFAULT '';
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
    htmlBody: row.html_body,
    status: row.status,
    attemptCount: row.attempt_count,
    lastError: row.last_error,
    createdAt: row.created_at,
    sentAt: row.sent_at,
  };
}

export async function createRequestRepository({ databaseUrl = process.env.DATABASE_URL, claimLeaseSeconds = 300 } = {}) {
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
            `INSERT INTO notification_outbox (id, request_id, kind, recipient, subject, body, html_body)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [notification.id, id, notification.kind, notification.recipient, notification.subject, notification.body, notification.html],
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

    async claimQueuedNotifications(limit = 50) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query(
          `UPDATE notification_outbox SET status = 'failed',
             last_error = COALESCE(last_error, 'Worker lease expired after the final attempt.')
           WHERE status = 'queued' AND attempt_count >= 4 AND next_attempt_at <= NOW()`,
        );
        const result = await client.query(
          `WITH ready AS (
             SELECT id FROM notification_outbox
             WHERE status = 'queued' AND attempt_count < 4 AND next_attempt_at <= NOW()
             ORDER BY created_at, id LIMIT $1 FOR UPDATE SKIP LOCKED
           )
           UPDATE notification_outbox AS outbox
           SET attempt_count = outbox.attempt_count + 1,
               next_attempt_at = NOW() + ($2::integer * INTERVAL '1 second')
           FROM ready
           WHERE outbox.id = ready.id
           RETURNING outbox.id, outbox.request_id, outbox.kind, outbox.recipient,
             outbox.subject, outbox.body, outbox.html_body, outbox.status, outbox.attempt_count,
             outbox.last_error, outbox.created_at, outbox.sent_at`,
          [limit, claimLeaseSeconds],
        );
        await client.query('COMMIT');
        return result.rows.map(mapNotification);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    },

    async markNotificationSent(id) {
      await pool.query(`UPDATE notification_outbox SET status = 'sent', sent_at = NOW() WHERE id = $1`, [id]);
    },

    async markNotificationFailed(id, attemptCount, errorMessage = '') {
      const delaysSeconds = [60, 300, 900];
      const nextDelay = attemptCount >= 4 ? 0 : delaysSeconds[Math.max(0, attemptCount - 1)];
      const result = await pool.query(
        `UPDATE notification_outbox
         SET status = CASE WHEN attempt_count >= 4 THEN 'failed' ELSE 'queued' END,
             next_attempt_at = NOW() + ($2::integer * INTERVAL '1 second'),
             last_error = $3
         WHERE id = $1`,
        [id, nextDelay, String(errorMessage).slice(0, 1000)],
      );
      return result.rowCount === 1;
    },

    async close() { await pool.end(); },
  };
}
