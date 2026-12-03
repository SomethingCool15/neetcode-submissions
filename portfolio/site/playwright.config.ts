import { defineConfig, devices } from "@playwright/test";

// Tests run against the static export (npm run build → out/), served locally.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  retries: 0, // zero tolerance: a flaky test is a bug
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://localhost:4321", trace: "off" },
  webServer: { command: "npx serve out -l 4321 --no-clipboard", url: "http://localhost:4321", reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
