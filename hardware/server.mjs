import { sendFile, startBoard } from '../shared/server.mjs';

startBoard({
  port: 4178,
  boardPath: '/',
  modeScript: new URL('mode.js', import.meta.url),
  serveAudio(response, letter) {
    sendFile(response, new URL(`../audio/${letter}.wav`, import.meta.url), 'audio/wav');
  },
});
