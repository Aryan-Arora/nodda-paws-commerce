import { defineConfig, devices } from "@playwright/test";

// Rebuilds with demo mode off. Run `npm run build` afterwards to restore the demo build.
export default defineConfig({
  testDir: "./e2e",
  testMatch: "demo-off.spec.ts",
  reporter: "line",
  use: { ...devices["Desktop Chrome"], baseURL: "http://127.0.0.1:3101" },
  webServer: {
    command: "npm run build && npm run start -- --hostname 127.0.0.1 --port 3101",
    env: { NEXT_PUBLIC_DEMO_MODE: "false" },
    url: "http://127.0.0.1:3101",
    reuseExistingServer: false,
    timeout: 240000,
  },
});
