import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    pool: "forks",
    // Real SQLite/fsync fixtures share the outer build runner CPU and IO budget.
    maxWorkers: 1,
  },
});
