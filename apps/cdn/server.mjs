import { createReadStream, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 4105);

const routes = {
  '/': {
    file: resolve(__dirname, 'index.html'),
    type: 'text/html; charset=utf-8',
  },
  '/index.html': {
    file: resolve(__dirname, 'index.html'),
    type: 'text/html; charset=utf-8',
  },
  '/omni-progress.global.js': {
    file: resolve(__dirname, '../../packages/progress/dist/omni-progress.global.js'),
    type: 'application/javascript; charset=utf-8',
  },
};

const server = createServer((req, res) => {
  const urlPath = (req.url ?? '/').split('?')[0] ?? '/';
  const entry = routes[urlPath];
  if (!entry || !existsSync(entry.file)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': entry.type });
  createReadStream(entry.file).pipe(res);
});

server.listen(port, () => {
  console.log(`CDN app listening on http://localhost:${port}`);
});
