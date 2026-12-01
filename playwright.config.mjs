import { defineConfig } from '@playwright/test';

const port = process.env.AZ_BOARD_DEMO_PORT ?? '4179';
const url = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: url,
    channel: process.env.AZ_BOARD_BROWSER_CHANNEL || undefined,
  },
  webServer: {
    command: 'npm run demo',
    url: `${url}/demo`,
    timeout: 10_000,
  },
});
