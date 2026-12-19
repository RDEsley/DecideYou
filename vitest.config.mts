import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    coverage: {
      provider: "v8",
      include: [
        "lib/engine/**",
        "lib/auth/password-policy.ts",
        "lib/auth/safe-next.ts",
        "lib/db/uuid.ts",
        "lib/kitchen/cook-report.ts",
        "lib/kitchen/cook-session.ts",
        "lib/kitchen/outbox.ts",
        "lib/planning/check-queue.ts",
        "lib/preferences/next-meal.ts",
        "lib/validators/preferences.ts",
      ],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
