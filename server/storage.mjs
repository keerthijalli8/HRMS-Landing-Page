import { appendFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

export async function saveRequest(record, dataFile) {
  await mkdir(dirname(dataFile), { recursive: true });
  await appendFile(dataFile, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 });
}
