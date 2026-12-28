import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { createRequestRepository } from './storage.mjs';
import { loadEnvFile, projectRoot } from './env.mjs';

await loadEnvFile();
const providerSpecifier = process.env.EMAIL_PROVIDER_MODULE;
if (!providerSpecifier) {
  throw new Error('EMAIL_PROVIDER_MODULE is not configured. Choose an email provider and add its adapter before sending queued notifications.');
}

const importTarget = providerSpecifier.startsWith('.') || providerSpecifier.includes('\\') || providerSpecifier.startsWith('/')
  ? pathToFileURL(resolve(projectRoot, providerSpecifier)).href
  : providerSpecifier;
const providerModule = await import(importTarget);
const sendEmail = providerModule.sendEmail || providerModule.default?.sendEmail || providerModule.default;
if (typeof sendEmail !== 'function') throw new Error('The email provider module must export sendEmail({ to, subject, text }).');

const repository = await createRequestRepository();
let sent = 0;
let failed = 0;
try {
  const queued = await repository.listQueuedNotifications();
  for (const notification of queued) {
    try {
      await sendEmail({ to: notification.recipient, subject: notification.subject, text: notification.body });
      await repository.markNotificationSent(notification.id);
      sent++;
    } catch {
      await repository.markNotificationFailed(notification.id);
      failed++;
    }
  }
} finally {
  await repository.close();
}

console.log(`Email outbox processed: ${sent} sent, ${failed} failed.`);
