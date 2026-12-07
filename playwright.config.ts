import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: {
    headless: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
  webServer: [
    {
      command: 'pnpm --filter @omniwc/app-react dev',
      url: 'http://localhost:4101',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: 'pnpm --filter @omniwc/app-vue dev',
      url: 'http://localhost:4102',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: 'pnpm --filter @omniwc/app-svelte dev',
      url: 'http://localhost:4103',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: 'pnpm --filter @omniwc/app-next dev',
      url: 'http://localhost:4104',
      reuseExistingServer: !process.env.CI,
      timeout: 90_000,
    },
    {
      command: 'pnpm --filter @omniwc/app-cdn dev',
      url: 'http://localhost:4105',
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
    },
  ],
});
