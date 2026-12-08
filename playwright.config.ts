import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './testing/tests',
  testMatch: /(homepage|login|search|navigation|footer|repository|accessibility)\.spec\.ts$/,
  timeout: 120000, workers: 2, expect: { timeout: 10000 },
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    ...devices['Desktop Chrome'], baseURL: 'https://github.com', locale: 'en-US',
    proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined,
    trace: 'on', screenshot: 'only-on-failure'
  },
  projects: [{name:'chromium'}]
});
