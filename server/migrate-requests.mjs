import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projectRoot, loadEnvFile } from './env.mjs';
import { createRequestRepository } from './storage.mjs';

await loadEnvFile();
const sourcePath = resolve(projectRoot, process.env.REQUESTS_FILE || 'data/requests.jsonl');
const contents = await readFile(sourcePath, 'utf8');
const repository = await createRequestRepository();
let imported = 0;
let alreadyPresent = 0;

try {
  for (const [index, line] of contents.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let record;
    try { record = JSON.parse(line); }
    catch { throw new Error(`Invalid JSON on line ${index + 1} of the legacy request file.`); }
    if (!record || typeof record !== 'object' || Array.isArray(record)
      || typeof record.id !== 'string' || !['demo', 'trial'].includes(record.type)
      || typeof record.createdAt !== 'string' || !Number.isFinite(Date.parse(record.createdAt))
      || typeof record.status !== 'string' || typeof record.workEmail !== 'string') {
      throw new Error(`Invalid request record on line ${index + 1} of the legacy request file.`);
    }
    if (await repository.importLegacy(record)) imported++;
    else alreadyPresent++;
  }
} finally {
  await repository.close();
}

console.log(`Legacy request import complete: ${imported} imported, ${alreadyPresent} already present. The source file was left unchanged.`);
