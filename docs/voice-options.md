# Voice options for the A–Z board

Generate the 26 clips once on your computer, then copy them to the board. The
board does not run a model or call a service when a button is pressed. You don't
need a GPU, subscription, or internet connection **on the playback device**.

| Option | What to use | Trade-off |
| --- | --- | --- |
| **Free, local voice — start here** | [Piper](https://github.com/OHF-Voice/piper1-gpl) with a downloaded English voice | No microphone, account, or GPU needed. The voice won't sound like you. Piper's engine is GPL-3.0; check the chosen voice's license separately. |
| **Local clone of your voice** | [Qwen3-TTS 0.6B Base](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base) | Uses one clean reference recording instead of 26 takes. Use the **Base** checkpoint and the model card's voice-clone instructions on your computer. The documented example uses CUDA; check compatibility before setting it up. Your sample can stay local. |
| **Paid, browser-based** | [ElevenLabs Instant Voice Cloning](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning), or a stock voice if you don't need a clone | No local model setup. A clone requires uploading a voice sample. Check [current pricing](https://elevenlabs.io/pricing), plan eligibility, and the provider's [privacy policy](https://elevenlabs.io/privacy-policy) before uploading. [Download the generated clips as WAV](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-i-download-generated-files-from-text-to-speech). |

## Generate and try a few clips first

1. Choose a voice. Follow the [Piper CLI guide](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md)
   to download a voice and write a WAV, use a **local file** as the Qwen reference
   (with its transcript if using the model card's example), or select a voice
   in ElevenLabs' Text to Speech tool.
2. Generate `A is for Apple`, `B is for Ball`, and `Z is for Zebra` as separate
   clips. Full phrases give the model more context than isolated letters.
   Listen for clear pronunciation and consistent volume before doing the rest.
   Use the pictured word on each tile so the audio matches the board.
3. Export **16-bit PCM WAV** files and save them in `audio/` at the project root
   as `a.wav`, `b.wav`, through `z.wav`. If your tool exports another format,
   convert it locally with [Audacity](https://www.audacityteam.org/); renaming
   the extension won't convert it.
4. Run `npm start` and open [the local board](http://127.0.0.1:4178/). Use your
   keyboard or click a picture to listen before connecting the USB buttons.
   `npm run demo` always plays tones, not these clips.

Only clone your own voice or an adult's voice with their explicit permission.
Don't upload your child's voice. Keep reference recordings and generated clips
private and out of Git. These are external tools for preparing files, not
dependencies installed or run by the board.
