import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.UI_FIXTURE_PORT ?? 4183);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests/ui',
  fullyParallel: true,
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: 'list',
  use: {
    channel: 'chromium',
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // npm test has just checked the project and built this fixture. Standalone
    // Playwright and npm run test:ui still need their own checked build.
    command: process.env.npm_lifecycle_event === 'test'
      ? 'node scripts/serve.mjs'
      : 'npm run build && node scripts/serve.mjs',
    url: baseURL,
    reuseExistingServer: false,
    // The source check alone can exceed four minutes on this complete fixture.
    timeout: 600_000,
  },
});
