export const notice = '';

/**
 * @param {string} letter
 * @param {string} filename
 */
export function playbackError(letter, filename) {
  return `Could not play ${letter}. Check audio/${filename} and press ${letter} again.`;
}
