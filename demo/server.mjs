import { startBoard } from '../shared/server.mjs';
import { demoTone } from './tone.mjs';

startBoard({
  port: Number(process.env.AZ_BOARD_DEMO_PORT ?? 4179),
  boardPath: '/demo',
  modeScript: new URL('mode.js', import.meta.url),
  serveAudio(response, letter) {
    const wav = demoTone(letter);
    response.writeHead(200, { 'Content-Type': 'audio/wav', 'Content-Length': wav.length }).end(wav);
  },
});
