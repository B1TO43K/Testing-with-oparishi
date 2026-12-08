import {defineConfig} from '@playwright/test';
import base from './playwright.config';
export default defineConfig(base, {
  testMatch: /lab5\.spec\.ts$/, outputDir: 'fandom-results',
  reporter: [['list'],['html',{open:'never',outputFolder:'fandom-report'}]]
});
