import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import {
  firstPartyLucideEntries,
  storybookPackedDependencyIncludes,
} from "../.storybook/dependency-optimization.ts";

// LN-CAT-033: icons imported by first-party source are prebundled.
test("Background Jobs icons are prebundled before browser tests start", () => {
  for (const icon of [
    "alarm-clock-check",
    "list-filter",
    "shield-off",
    "square-check",
    "timer",
  ]) {
    assert.ok(
      storybookPackedDependencyIncludes.includes(
        `@lucide/svelte/icons/${icon}`,
      ),
      icon,
    );
  }
});

test("a newly imported first-party icon is derived without a manual entry", (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "lapis-lucide-entries-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, "packages/example/src/lib");
  mkdirSync(source, { recursive: true });
  mkdirSync(path.join(root, "packages/example/node_modules"), {
    recursive: true,
  });
  writeFileSync(
    path.join(source, "Panel.svelte"),
    '<script>import Kite from "@lucide/svelte/icons/kite";</script>',
  );
  writeFileSync(
    path.join(root, "packages/example/node_modules/ignored.js"),
    'import "@lucide/svelte/icons/ignored";',
  );
  assert.deepEqual(firstPartyLucideEntries(root), [
    "@lucide/svelte/icons/kite",
  ]);
});
