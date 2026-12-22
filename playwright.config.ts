import { defineConfig, devices } from "@playwright/test";

// End-to-end checks run against a production build on port 3217, using the
// Google Chrome already installed on this Mac (no browser download).
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // This Mac runs other dev servers and iCloud sync; fewer workers and a
  // longer expect timeout keep hydration-dependent checks from flaking.
  workers: 2,
  reporter: [["list"]],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    channel: "chrome",
    baseURL: "http://localhost:3217",
  },
  projects: [
    {
      name: "desktop",
      use: { channel: "chrome", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], channel: "chrome" },
    },
  ],
  webServer: {
    command: "npm run build && npx next start -p 3217",
    url: "http://localhost:3217",
    timeout: 240_000,
    reuseExistingServer: false,
  },
});
