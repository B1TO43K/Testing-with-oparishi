import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://www.selenium.dev',
    trace: 'retain-on-failure',
  },
});
