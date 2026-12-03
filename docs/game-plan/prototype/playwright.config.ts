import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'e2e',
  timeout: 120_000,
  use: { baseURL: 'http://localhost:4317' },
  webServer: { command: 'npm run preview', port: 4317, reuseExistingServer: true },
  reporter: 'list',
})
