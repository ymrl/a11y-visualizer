/// <reference types="vitest" />
import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

// Vitest config for running in Node + jsdom (no Playwright/browser server)
export default defineConfig({
  plugins: [react()],
  build: {
    target: ["es2022", "chrome89", "edge89"],
  },
  test: {
    environment: "jsdom",
    pool: "threads",
    setupFiles: ["./vitest.setup.jsdom.ts"],
    // Search from the monorepo root so that workspace packages are tested from
    // their real paths, not through symlinks in node_modules
    dir: "../..",
    include: [
      "apps/browser_extension/{src,entrypoints}/**/*.test.{ts,tsx}",
      "packages/*/src/**/*.test.{ts,tsx}",
    ],
    exclude: [
      // Setting `exclude` replaces the defaults (e.g. node_modules), so keep them
      ...configDefaults.exclude,
      // Browser-dependent tests that require real layout
      "packages/rules/src/target-size/**",
    ],
    browser: {
      enabled: false,
    },
  },
});
