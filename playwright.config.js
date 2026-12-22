const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',

  testMatch: [
    'test/**/*.spec.js',
    'utils/**/*.spec.js'
  ],

  use: {
    browserName: 'chromium',
    channel: 'msedge',
    headless: false
  }
});