// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Select environment (STAGE or PROD). Default is STAGE.
const env = process.env.ENV || 'STAGE';

// Load environment-specific variables from the respective .env file.
dotenv.config({
  path: process.env.ENV_FILE || `./${env}.env`
});

export default defineConfig({

  // Location of all test files.
  testDir: './tests',

  // Allow tests to run in parallel.
  fullyParallel: true,

  // Prevent accidental use of test.only in CI.
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice in CI and disable retries locally.
  retries: process.env.CI ? 2 : 0,

  // Run maximum 2 workers.
  workers: process.env.CI ? 2 : 2,

  // Generate HTML test execution report.
  reporter: 'html',

  use: {
    // Run tests in headless mode in CI and headed mode locally.
    headless: !!process.env.CI,

    // Capture screenshots only when a test fails.
    screenshot: 'only-on-failure',

    // Retain video recordings only for failed tests.
    video: 'retain-on-failure',

    // Capture trace when a test is retried for the first time.
    trace: 'on-first-retry',
  },

  // Configure tests to run on different browsers.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
