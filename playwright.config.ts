import { defineConfig } from '@playwright/test';
 
export default defineConfig({
  // Set to false to ensure tests run sequentially in single browser
  fullyParallel: process.env.CI ? true : false,
  timeout:600000,
 
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
 
  // 4 workers in CI, 1 worker locally
  workers: process.env.CI ?4  : 1,
 
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/results.xml' }],
  ],
 
  use: {
    trace: 'on-first-retry',
  },
 
  projects: [
    {
      name: 'chromium',
      use: {
        headless: false, // Set to false for local debugging, true for CI
        viewport: null, // disables the fixed viewport
        launchOptions: {
          args: ['--start-maximized'], // maximizes the browser window
        },
      },
    },
  ],
});
 
// Alternative: If you want different behavior for local vs CI
export const alternativeConfig = defineConfig({
  // Keep parallel false for single browser instance
  fullyParallel: false,
 
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
 
  // Single worker for both environments, but you can customize
  workers: process.env.CI ? 1 : 1, // Both CI and local use 1 worker
 
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/results.xml' }],
  ],
 
  use: {
    trace: 'on-first-retry',
   
    // Optional: Add screenshot on failure for better debugging
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
 
  projects: [
    {
      name: 'chromium',
      use: {
        headless: true,
        viewport: null, // disables the fixed viewport
        launchOptions: {
          args: [
            '--start-maximized', // maximizes the browser window
            // Optional: Add more Chrome flags for stability
            '--no-sandbox',
            '--disable-dev-shm-usage',
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor'
          ],
        },
      },
    },
  ],
});
 
// If you want to keep parallel execution but still use single browser instance
export const hybridConfig = defineConfig({
  // Keep parallel true but limit workers
  fullyParallel: true,
 
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
 
  // Single worker ensures single browser instance even with parallel true
  workers: 1,
 
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/results.xml' }],
  ],
 
  use: {
    trace: 'on-first-retry',
  },
 
  projects: [
    {
      name: 'chromium',
      use: {
        headless: true, // Set to false for local debugging, true for CI
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
  ],
});
 
