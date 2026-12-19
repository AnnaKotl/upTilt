import { defineConfig, devices } from '@playwright/test';
// Keep verification independent of an already running Astro development server.
const port = 4394;
const baseURL = `http://127.0.0.1:${port}/upTilt/`;
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: `npm run preview -- --ignore-lock --host 127.0.0.1 --port ${port}`,
    url: baseURL + 'uk/',
    reuseExistingServer: false,
  },
});
