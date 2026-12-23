import { expect, test } from '@playwright/test';

test('all 26 letters have matching artwork and play distinct tones from the demo server', async ({ page }) => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const updatedTiles = new Map([
    ['I', 'Iguana'],
    ['Q', 'Quilt'],
    ['R', 'Rabbit'],
    ['Y', 'Yak'],
  ]);
  const artwork = page.waitForResponse('**/pictures.svg');
  await page.goto('/demo');
  await expect(page.getByText('Demo mode:', { exact: false })).toBeVisible();
  await expect(page.getByRole('button')).toHaveCount(26);
  const sprite = await artwork;
  expect(sprite.ok()).toBe(true);
  const symbols = [...(await sprite.text()).matchAll(/<symbol id="([A-Z])"/g)];
  expect(symbols.map((match) => match[1]).join('')).toBe(letters);

  let previous;
  const clips = new Set();
  for (const letter of letters) {
    const tile = page.getByRole('button', { name: new RegExp(`^${letter} for `) });
    const word = updatedTiles.get(letter);
    if (word) {
      await expect(tile).toHaveAccessibleName(`${letter} for ${word}`);
      await expect(tile.getByText(word, { exact: true })).toBeVisible();
    }
    await expect(tile.locator('use')).toHaveAttribute('href', `pictures.svg#${letter}`);
    const loading = page.waitForResponse(`**/audio/${letter.toLowerCase()}.wav`);
    if (letter === 'Z') await tile.click();
    else await page.keyboard.press(letter.toLowerCase());
    const clip = await loading;
    await expect(tile).toHaveClass('playing');
    expect(clip.ok()).toBe(true);
    clips.add((await clip.body()).toString('base64'));
    if (previous) await expect(previous).not.toHaveClass('playing');
    previous = tile;
  }
  expect(clips.size).toBe(26);

  // Repeated keydown (same held key) and modified shortcuts must not reload.
  const starting = page.waitForRequest('**/audio/z.wav');
  await page.keyboard.down('z');
  await starting;
  await expect(page.getByRole('button', { name: 'Z for Zebra' })).toHaveClass('playing');
  const unexpected = [];
  page.on('request', (request) => {
    if (request.url().includes('/audio/')) unexpected.push(request.url());
  });
  await page.keyboard.down('z');
  await page.keyboard.up('z');
  await page.keyboard.press('Control+a');
  await expect(page.getByRole('button', { name: 'Z for Zebra' })).not.toHaveClass('playing', { timeout: 6_000 });
  expect(unexpected).toEqual([]);
});

test('missing, corrupt and stalled clips report an error and do not prevent recovery', async ({ page }) => {
  await page.route('**/audio/a.wav', (route) => route.fulfill({ status: 404 }));
  await page.route('**/audio/b.wav', (route) =>
    route.fulfill({ contentType: 'audio/wav', body: 'not audio' }));
  let stalled;
  await page.route('**/audio/c.wav', (route) => { stalled = route; });
  await page.goto('/demo');
  const status = page.getByRole('status');
  for (const letter of 'ABC') {
    await page.keyboard.press(letter.toLowerCase());
    await expect(status).toContainText(`Could not play the test tone for ${letter}`, { timeout: 7_000 });
    await expect(page.locator('.playing')).toHaveCount(0);
  }
  await stalled.abort();
  await page.getByRole('button', { name: 'D for Dog' }).click();
  await expect(page.getByRole('button', { name: 'D for Dog' })).toHaveClass('playing');
  await expect(status).toBeEmpty();
});

test('the local server does not expose repository files or directory listings', async ({ request, baseURL }) => {
  for (const path of ['/README.md', '/package.json', '/audio/', '/audio/aa.wav', '/hardware/mode.js']) {
    expect((await request.get(path)).status()).toBe(404);
  }
  expect((await request.post('/demo')).status()).toBe(405);
  const unexpectedHost = `external.example:${new URL(baseURL).port}`;
  expect((await request.get('/demo', { headers: { Host: unexpectedHost } })).status()).toBe(403);
});
