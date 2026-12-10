import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  use: { browserName: "chromium", viewport: { width: 640, height: 400 } },
});
