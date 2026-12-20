// Tiny static server so Skyneedle can be previewed locally with one command.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'game');
const port = Number(process.env.PORT ?? 8080);

const server = createServer(async (_req, res) => {
  try {
    const page = await readFile(join(root, 'index.html'));
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(page);
  } catch {
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('game/index.html not found');
  }
});

server.listen(port, () => console.log(`skyneedle preview at http://localhost:${port}`));
