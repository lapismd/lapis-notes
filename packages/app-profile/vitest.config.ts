import { svelte } from "@sveltejs/vite-plugin-svelte";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [svelte()],
  ssr: { noExternal: true },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "node",
          include: ["src/**/*.test.ts"],
          exclude: [
            ...configDefaults.exclude,
            "src/native-chat/selection-persistence.test.ts",
          ],
        },
      },
      {
        extends: true,
        resolve: { conditions: ["browser"] },
        test: {
          name: "components",
          environment: "jsdom",
          include: ["src/native-chat/selection-persistence.test.ts"],
        },
      },
    ],
  },
});
