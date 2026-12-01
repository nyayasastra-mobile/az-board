import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';

const host = '127.0.0.1';

export function startBoard({ port, boardPath, modeScript, serveAudio }) {
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new RangeError('Board port must be an integer from 1 to 65535.');
  }
  const assets = new Map([
    [boardPath, [new URL('index.html', import.meta.url), 'text/html; charset=utf-8']],
    ['/board.js', [new URL('board.js', import.meta.url), 'text/javascript; charset=utf-8']],
    ['/board.css', [new URL('board.css', import.meta.url), 'text/css; charset=utf-8']],
    ['/pictures.svg', [new URL('pictures.svg', import.meta.url), 'image/svg+xml']],
    ['/mode.js', [modeScript, 'text/javascript; charset=utf-8']],
  ]);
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
    const asset = assets.get(path);
    if (asset) {
      sendFile(response, ...asset);
      return;
    }
    const audio = /^\/audio\/([a-z])\.wav$/.exec(path);
    if (audio) {
      serveAudio(response, audio[1]);
      return;
    }
    response.writeHead(404).end('Not found.');
  });
  server.once('error', (error) => {
    console.error(`Cannot start the board at http://${host}:${port}: ${error.code ?? 'server error'}`);
    process.exitCode = 1;
  });
  server.listen(port, host, () => console.log(`Board ready at http://${host}:${port}${boardPath}`));
}

export function sendFile(response, file, contentType) {
  const stream = createReadStream(file);
  response.once('close', () => stream.destroy());
  stream.once('error', (error) => {
    if (response.destroyed) return;
    if (error.code === 'ENOENT') {
      response.writeHead(404).end('Not found.');
      return;
    }
    console.error(`Cannot read ${file.pathname.split('/').at(-1)}: ${error.code ?? 'file error'}`);
    if (response.headersSent) response.destroy();
    else response.writeHead(500).end('Cannot read board file.');
  });
  stream.once('open', () => {
    if (response.destroyed) return;
    response.setHeader('Content-Type', contentType);
    stream.pipe(response);
  });
}
