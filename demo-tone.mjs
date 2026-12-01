export function demoTone(letter) {
  const sampleRate = 8_000;
  const samples = sampleRate;
  const wav = Buffer.alloc(44 + samples * 2);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(samples * 2, 40);
  const frequency = 320 + (letter.charCodeAt(0) - 97) * 12;
  for (let i = 0; i < samples; i++) {
    const fade = Math.min(1, i / 80, (samples - 1 - i) / 160);
    wav.writeInt16LE(Math.round(1_750 * fade * Math.sin(i * 2 * Math.PI * frequency / sampleRate)), 44 + i * 2);
  }
  return wav;
}
