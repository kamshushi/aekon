import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test',
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: 'http://127.0.0.1:3200',
    channel: process.env.PW_CHANNEL || 'chrome',
  },
});
