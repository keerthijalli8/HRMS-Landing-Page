import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { createRequestRepository } from './storage.mjs';
import { loadEnvFile, projectRoot } from './env.mjs';

const maxAttempts = 4;

export async function processQueuedNotifications({ repository, sendEmail, logger = console, limit = 50 }) {
  const notifications = await repository.claimQueuedNotifications(limit);
  let sent = 0;
  let failed = 0;
  for (const notification of notifications) {
    try {
      await sendEmail(notification);
      await repository.markNotificationSent(notification.id);
      sent++;
    } catch (error) {
      await repository.markNotificationFailed(notification.id, notification.attemptCount, error?.message || 'SMTP delivery failed.');
      logger.error?.(`Notification ${notification.id} failed on attempt ${notification.attemptCount}/${maxAttempts}.`);
      failed++;
    }
  }
  return { claimed: notifications.length, sent, failed };
}

export async function loadEmailProvider(env = process.env) {
  const specifier = env.EMAIL_PROVIDER_MODULE || './server/emailProvider.mjs';
  const importTarget = specifier.startsWith('.') || specifier.includes('\\') || specifier.startsWith('/')
    ? pathToFileURL(resolve(projectRoot, specifier)).href
    : specifier;
  const providerModule = await import(importTarget);
  const createProvider = providerModule.createEmailProvider || providerModule.default?.createEmailProvider;
  if (typeof createProvider !== 'function') throw new Error('The email provider module must export createEmailProvider({ env }).');
  return createProvider({ env });
}

export async function runNotificationBatch({ repository, provider, logger = console, limit = 50 }) {
  if (provider?.missing?.length) {
    logger.warn?.(`SMTP is not configured (${provider.missing.join(', ')}). Notifications remain queued; no attempts were used.`);
    return { configured: false, claimed: 0, sent: 0, failed: 0 };
  }
  if (typeof provider?.send !== 'function') throw new Error('The configured email provider does not expose send(notification).');
  return { configured: true, ...await processQueuedNotifications({ repository, sendEmail: (notification) => provider.send(notification), logger, limit }) };
}

async function main() {
  await loadEnvFile();
  const provider = await loadEmailProvider(process.env);
  if (provider?.missing?.length) {
    console.warn(`SMTP is not configured (${provider.missing.join(', ')}). Notifications remain queued; no attempts were used.`);
    return;
  }

  const repository = await createRequestRepository();
  const once = process.argv.includes('--once');
  const pollInterval = Math.max(1_000, Math.min(300_000, Number(process.env.NOTIFICATION_POLL_INTERVAL_MS) || 30_000));
  let stopping = false;
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { stopping = true; });

  try {
    do {
      const result = await runNotificationBatch({ repository, provider });
      if (result.claimed) console.log(`Notification batch: ${result.sent} sent, ${result.failed} failed.`);
      if (once || stopping) break;
      await new Promise((resolve) => setTimeout(resolve, pollInterval));
    } while (!stopping);
  } finally {
    provider.close?.();
    await repository.close();
  }
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) await main();
