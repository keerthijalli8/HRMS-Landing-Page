import { createApiServer } from './app.mjs';
import { loadEnvFile } from './env.mjs';
import { createRequestRepository } from './storage.mjs';

await loadEnvFile();

const port = Number(process.env.API_PORT || 5176);
const repository = await createRequestRepository();
const server = createApiServer({ repository });
server.listen(port, () => console.log(`Technomold request API listening on port ${port}`));

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(async () => {
    await repository.close();
    process.exit(0);
  }));
}
