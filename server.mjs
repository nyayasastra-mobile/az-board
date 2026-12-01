import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { demoTone } from './demo-tone.mjs';

const demo = process.argv.includes('--demo');
const boardPath = demo ? '/demo' : '/';
const assets = new Map([
  [boardPath, ['index.html', 'text/html; charset=utf-8']],
  ['/board.js', ['board.js', 'text/javascript; charset=utf-8']],
  ['/board.css', ['board.css', 'text/css; charset=utf-8']],
  ['/pictures.svg', ['pictures.svg', 'image/svg+xml']],
]);
const host = '127.0.0.1';
const port = demo ? 4179 : 4178;

const server = createServer((request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  response.setHeader('Content-Security-Policy', "default-src 'self'; base-uri 'none'; frame-ancestors 'none'");
  response.setHeader('Cache-Control', 'no-store');
  if (request.headers.host !== `${host}:${port}`) {
    response.writeHead(403).end('Use the local board address.');
    return;
  }
  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' }).end('Method not allowed.');
    return;
  }
  const path = request.url ?? '';
  const audio = /^\/audio\/([a-z])\.wav$/.exec(path);
  if (demo && audio) {
    const wav = demoTone(audio[1]);
    response.writeHead(200, { 'Content-Type': 'audio/wav', 'Content-Length': wav.length }).end(wav);
    return;
  }
  const asset = assets.get(path) ??
    (audio ? [path.slice(1), 'audio/wav'] : null);
  if (!asset) {
    response.writeHead(404).end('Not found.');
    return;
  }

  const [filename, contentType] = asset;
  const stream = createReadStream(new URL(filename, import.meta.url));
  response.once('close', () => stream.destroy());
  stream.once('error', (error) => {
    if (response.destroyed) return;
    if (error.code === 'ENOENT') {
      response.writeHead(404).end('Not found.');
      return;
    }
    console.error(`Cannot read ${filename}: ${error.code ?? 'file error'}`);
    if (response.headersSent) response.destroy();
    else response.writeHead(500).end('Cannot read board file.');
  });
  stream.once('open', () => {
    if (response.destroyed) return;
    response.setHeader('Content-Type', contentType);
    stream.pipe(response);
  });
});

server.once('error', (error) => {
  console.error(`Cannot start the board at http://${host}:${port}: ${error.code ?? 'server error'}`);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log(`Board ready at http://${host}:${port}${boardPath}`));
