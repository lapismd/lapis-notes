import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { configDefaults, defineConfig } from "vitest/config";
import {
  storybookFirstPartyPackageExcludes,
  storybookPackedDependencyIncludes,
} from "./.storybook/dependency-optimization.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  optimizeDeps: {
    exclude: [...storybookFirstPartyPackageExcludes],
    include: [
      "aria-query",
      "react",
      "react-dom",
      "react-dom/client",
      "@storybook/addon-a11y/preview",
      "@storybook/svelte-vite",
      ...storybookPackedDependencyIncludes,
    ],
  },
  ssr: {
    noExternal: ["aria-query"],
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(dirname, ".storybook") }),
        ],
        optimizeDeps: {
          exclude: [...storybookFirstPartyPackageExcludes],
          include: [
            "aria-query",
            "react",
            "react-dom",
            "react-dom/client",
            "@storybook/addon-a11y/preview",
            "@storybook/svelte-vite",
            ...storybookPackedDependencyIncludes,
          ],
        },
        ssr: {
          noExternal: ["aria-query"],
        },
        test: {
          name: "storybook",
          exclude: [...configDefaults.exclude],
          setupFiles: ["./.storybook/vitest.setup.ts"],
          testTimeout: 120_000,
          // App-backed stories share browser-level compatibility and overlay
          // resources. Run files serially so one App can finish teardown before
          // another file installs its lifecycle lease in the same browser.
          fileParallelism: false,
          browser: {
            enabled: true,
            fileParallelism: false,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
