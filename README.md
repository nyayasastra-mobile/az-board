# A–Z Talking Board

Press a physical button, tap a picture, or type a letter to play the audio clip
for it. There are 26 illustrated tiles, from A for Apple to Z for Zebra. Pressing
another letter replaces the current clip; holding a physical button does not
repeat it. The page also prints matching picture labels.

**For a two-year-old:** use the touchscreen version on a securely positioned
tablet or touchscreen computer under adult supervision. The
[physical-board guide](docs/hardware.md) is for an **adult-operated prototype**.
Arcade buttons, fasteners, and cables are not certified toddler toy parts. Do
not let a child use the DIY hardware until the assembled unit has been
independently assessed for that age.

## Try it without hardware or recordings

Install [Node.js LTS](https://nodejs.org/en/download) (22 or later), then run
`npm run demo` from the project directory. Open **http://127.0.0.1:4179/demo**.
Click a picture or type A–Z. Each letter plays a different test tone and
highlights its tile. Hold a letter to check that it doesn't replay; press
another to interrupt it. Start at low volume and stop the server with **Ctrl+C**.

The demo needs no USB board, microphone, recordings, or npm install. It doesn't
read or write your recordings. Use the normal launch below to hear spoken
letters instead of tones.

## Set up spoken audio

You don't need to record all 26 letters. See the [voice options guide](docs/voice-options.md)
for a free local voice, a local clone of your own voice, and a paid cloud option.
All three generate clips once; the board plays those files offline.

To record your own clips instead:

1. Make 26 short recordings on your phone or computer. Say just the letter
   (e.g. "A") or the letter and word (e.g. "A is for Apple"), whichever you prefer.
2. Export each clip as **WAV, 16-bit PCM**. If your recorder exports M4A or MP3,
   convert it locally with an app such as [Audacity](https://www.audacityteam.org/);
   changing the filename extension does not convert it.
3. Create an `audio` folder at the project root (beside `package.json`). Copy the recordings there as
   lowercase `a.wav`, `b.wav`, through `z.wav`. That folder is Git-ignored: keep a
   private backup and do not commit, upload, or publicly host the recordings.

## Run the board

Install [Node.js LTS](https://nodejs.org/en/download) (22 or later) on the host.
From the project directory, run:

```text
npm start
```

Open **http://127.0.0.1:4178** in a browser **on the same device**. No packages
need to be installed to run the board, and it does not need internet access
once the files and browser are in place. The server does not accept connections
from other devices. A separate tablet cannot connect to this address on your
computer; the touchscreen mode requires a device that can run the local app
itself, such as a Windows tablet.

Start at low volume. Keep the board tab in front for physical buttons. Test all
26 clips before use. If the board reports it cannot play a letter, check its
filename and PCM encoding, then press the letter again. If playback is shown but
you hear nothing, check the selected speaker and device volume. To print labels,
choose **Print** in the browser. Stop the local server with **Ctrl+C**.

## Develop

- [`demo/`](demo/) serves test tones and never reads the recordings.
- [`hardware/`](hardware/) serves your local WAV files. The USB encoder sends
  ordinary keyboard events; no custom driver or firmware runs in this project.
- [`shared/`](shared/) contains the illustrated board, keyboard input,
  playback, and loopback HTTP server used by both modes.

```text
npm ci
npm run check
npx playwright install chromium
npm test
```

To use an installed Edge browser, set `AZ_BOARD_BROWSER_CHANNEL=msedge` before
running `npm test` and skip the Chromium download. Playwright starts its own
demo server. If a demo is already running on port 4179, set
`AZ_BOARD_DEMO_PORT` to a free port before running the tests.
