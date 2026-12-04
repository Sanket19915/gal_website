import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createStaticServer, builtBase } from './static-server.mjs';

const { values } = parseArgs({ options: { host: { type: 'string', default: '127.0.0.1' }, port: { type: 'string', default: '4173' } } });
const directory = fileURLToPath(new URL('../dist/', import.meta.url));
const base = await builtBase(directory);
const server = createStaticServer({ directory, base });
server.listen(Number(values.port), values.host, () => console.log(`Static site ready at http://${values.host}:${server.address().port}${base}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
