const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { defineConfig, devices } = require('@playwright/test');

const authFile = path.resolve(__dirname, '.auth/user.json');
const isSerialRun = process.argv.some(
  (arg) =>
    arg.includes('inventory') ||
    arg.includes('purchase-mutating') ||
    arg.includes('cross-module') ||
    arg.includes('bank-cash')
);

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : isSerialRun ? 1 : 4,
  timeout: 90_000,
  expect: {
    timeout: 15_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    baseURL: process.env.BETA_ROOT_URL || 'https://lbscsv2react.accozen.co.in/v2/#/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
  },
  projects: [
    {
      name: 'setup',
      testDir: './tests',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'product-service',
      testDir: './tests/product-service',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'cross-module',
      testDir: './tests/cross-module',
      fullyParallel: false,
      expect: { timeout: 30_000 },
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'inventory',
      testDir: './tests/inventory',
      fullyParallel: false,
      expect: { timeout: 60_000 },
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'purchase-readonly',
      testDir: './tests/purchase',
      grepInvert: /@mutating/,
      fullyParallel: true,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'purchase-mutating',
      testDir: './tests/purchase',
      grep: /@mutating/,
      fullyParallel: false,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'sales',
      testDir: './tests/sales',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'shared',
      testDir: './tests/shared',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
    {
      name: 'bank-cash',
      testDir: './tests/bank-cash',
      fullyParallel: false,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        storageState: authFile,
        video: 'retain-on-failure',
      },
      dependencies: ['setup'],
    },
  ],
});
