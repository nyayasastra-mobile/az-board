import { defineConfig } from '@playwright/test';

const url = 'http://127.0.0.1:4179';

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
