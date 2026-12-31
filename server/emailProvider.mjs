import nodemailer from 'nodemailer';

export function getMissingSettings(env = process.env) {
  const missing = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_FROM'].filter((key) => !String(env[key] || '').trim());
  if (Boolean(env.SMTP_USER) !== Boolean(env.SMTP_PASS)) missing.push(env.SMTP_USER ? 'SMTP_PASS' : 'SMTP_USER');
  return missing;
}

export function createEmailProvider({ env = process.env } = {}) {
  const missing = getMissingSettings(env);
  if (missing.length) return { missing };

  const port = Number(env.SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) throw new Error('SMTP_PORT must be a valid TCP port.');
  const secureValue = String(env.SMTP_SECURE).toLowerCase();
  const requireTlsValue = String(env.SMTP_REQUIRE_TLS || String(secureValue !== 'true')).toLowerCase();
  if (!['true', 'false'].includes(secureValue) || !['true', 'false'].includes(requireTlsValue)) {
    throw new Error('SMTP_SECURE and SMTP_REQUIRE_TLS must be true or false.');
  }

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST.trim(),
    port,
    secure: secureValue === 'true',
    requireTLS: requireTlsValue === 'true',
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 30_000,
  });
  return {
    async send(notification) {
      return transport.sendMail({
        from: env.SMTP_FROM.trim(),
        to: notification.recipient,
        subject: notification.subject,
        text: notification.body,
        html: notification.htmlBody || undefined,
      });
    },
    close() { transport.close(); },
  };
}
