import { defineConfig, devices } from "@playwright/test";

// The site as Vercel serves it: the static export at the root.
const PORT = 4311;
const ROOT = "test-results/serve";

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  outputDir: "test-results/e2e",
  reporter: [["list"]],
  use: { baseURL: `http://127.0.0.1:${PORT}`, reducedMotion: "reduce", locale: "en-US" },
  webServer: {
    command: `npm run build && rm -rf ${ROOT} && mkdir -p ${ROOT} && cp -r out/. ${ROOT}/ && python3 -m http.server ${PORT} --bind 127.0.0.1 --directory ${ROOT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: false,
    timeout: 300_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 812 }, deviceScaleFactor: 1 } },
  ],
});
