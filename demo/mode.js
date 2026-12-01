export const notice = 'Demo mode: buttons play test tones, not voice recordings.';

/** @param {string} letter */
export function playbackError(letter) {
  return `Could not play the test tone for ${letter}. Check that the demo server is running and try again.`;
}
