// @ts-check
export {};

const pictures = [
  'Apple', 'Ball', 'Cat', 'Dog', 'Egg', 'Fish', 'Grapes', 'Hat', 'Ice cream',
  'Jar', 'Kite', 'Leaf', 'Moon', 'Nest', 'Orange', 'Pear', 'Queen', 'Rainbow',
  'Sun', 'Tree', 'Umbrella', 'Van', 'Whale', 'Xylophone', 'Yoyo', 'Zebra',
];

const board = document.getElementById('board');
const status = document.getElementById('status');
const demoNotice = document.getElementById('demo-notice');
if (!board || !status || !demoNotice) throw new Error('The board markup is missing.');
const demo = location.pathname === '/demo';
demoNotice.hidden = !demo;

const svgNs = 'http://www.w3.org/2000/svg';
/** @type {Map<string, HTMLButtonElement>} */
const buttons = new Map();
const startupLimitMs = 5_000;

/** @type {{ audio: HTMLAudioElement, button: HTMLButtonElement, timer: number } | null} */
let active = null;

pictures.forEach((picture, index) => {
  const letter = String.fromCharCode(65 + index);
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `${letter} for ${picture}`);
  const label = document.createElement('strong');
  label.textContent = letter;
  const image = document.createElementNS(svgNs, 'svg');
  image.setAttribute('viewBox', '0 0 64 64');
  image.setAttribute('aria-hidden', 'true');
  const artwork = document.createElementNS(svgNs, 'use');
  artwork.setAttribute('href', `pictures.svg#${letter}`);
  image.append(artwork);
  const caption = document.createElement('span');
  caption.textContent = picture;
  button.append(label, image, caption);
  button.addEventListener('click', () => play(letter, button, status));
  buttons.set(letter, button);
  board.append(button);
});

document.addEventListener('keydown', (event) => {
  if (event.repeat || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
      !/^[a-z]$/i.test(event.key)) return;
  const letter = event.key.toUpperCase();
  const button = buttons.get(letter);
  if (!button) return;
  event.preventDefault();
  play(letter, button, status);
});

window.addEventListener('pagehide', stop);

function stop() {
  const current = active;
  if (!current) return;
  active = null;
  window.clearTimeout(current.timer);
  current.button.classList.remove('playing');
  current.audio.pause();
  current.audio.removeAttribute('src');
  current.audio.load();
}

/**
 * @param {string} letter
 * @param {HTMLButtonElement} button
 * @param {HTMLElement} status
 */
function play(letter, button, status) {
  stop();
  status.textContent = '';
  const audio = new Audio();
  const filename = `${letter.toLowerCase()}.wav`;
  const failed = () => {
    if (active?.audio !== audio) return;
    stop();
    status.textContent = demo
      ? `Could not play the test tone for ${letter}. Check that the demo server is running and try again.`
      : `Could not play ${letter}. Check audio/${filename} and press ${letter} again.`;
  };
  const timer = window.setTimeout(failed, startupLimitMs);
  active = { audio, button, timer };
  audio.addEventListener('error', failed);
  audio.addEventListener('ended', () => {
    if (active?.audio === audio) stop();
  });
  audio.src = `audio/${filename}`;
  void audio.play().then(() => {
    if (active?.audio !== audio) return;
    window.clearTimeout(timer);
    button.classList.add('playing');
  }, failed);
}
