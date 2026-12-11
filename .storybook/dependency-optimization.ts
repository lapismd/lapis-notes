import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
function firstPartySourceRoots(root: string): string[] {
  return [
    ...readdirSync(path.join(root, "packages"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join("packages", entry.name, "src")),
    "stories",
    ".storybook",
  ];
}
const sourceExtensions = /\.(?:svelte|ts|js|mjs)$/u;
const lucideEntry = /["'](@lucide\/svelte\/icons\/[a-z0-9-]+)["']/gu;

function* sourceFiles(directory: string): Generator<string> {
  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === "dist") continue;
    const child = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(child);
    else if (sourceExtensions.test(entry.name)) yield child;
  }
}

/**
 * LN-CAT-033: every direct Lucide entry imported by first-party source is
 * prebundled, so a newly used icon cannot trigger a late optimizer reload.
 */
export function firstPartyLucideEntries(
  root: string = repositoryRoot,
): string[] {
  const entries = new Set<string>();
  for (const sourceRoot of firstPartySourceRoots(root)) {
    for (const file of sourceFiles(path.join(root, sourceRoot))) {
      for (const match of readFileSync(file, "utf8").matchAll(lucideEntry)) {
        entries.add(match[1]);
      }
    }
  }
  return [...entries].sort();
}

export const storybookFirstPartyPackageExcludes = [
  "@lapis-notes/api",
  "@lapis-notes/ui",
  "@lapis-notes/workspace",
  "@lapis-notes/file-explorer",
  "@lapis-notes/language-service",
  "@lapis-notes/app-profile",
  "@lapis-notes/markdown",
  "@lapismd/design-core",
] as const;

const packedDependencyIncludes = [
  "@lapis-notes/history/repository",
  "@lapis-notes/app-profile > @lapismd/agent-ui",
  "@lapis-notes/app-profile > @lapismd/agent-ui/core",
  "@lapis-notes/app-profile > @lapismd/agent-ui/chat",
  "@lapis-notes/app-profile > @lapismd/agent-ui/screens",
  "@storybook/addon-a11y > axe-core",
  "@lapis-notes/api > nostr-tools/pure",
  "@lapis-notes/api > nostr-tools/nip44",
  "@lapis-notes/api > eventemitter3",
  "@lapis-notes/api > @lapismd/ai-host/file-tools",
  "@lapis-notes/api > @noble/hashes/sha2.js",
  "@lapis-notes/api > @noble/hashes/utils.js",
  "@lapis-notes/api > @noble/hashes/hkdf.js",
  "@lapis-notes/api > @noble/hashes/argon2.js",
  "@lapis-notes/api > @noble/hashes/hmac.js",
  "@lapis-notes/api > @noble/ciphers/chacha.js",
  "@lapismd/mira/**",
  "@lapismd/design-core > tailwind-merge",
  "@lapismd/mira > tailwind-merge",
  "@lapismd/mira-plugin-mermaid > @braintree/sanitize-url",
  "@lapismd/mira-plugin-mermaid > dayjs",
  "@lapismd/mira-plugin-mermaid > fastdom",
  "@lapismd/mira-plugin-mermaid > fastdom/extensions/fastdom-promised.js",
  "@codemirror/commands",
  "@codemirror/language",
  "@codemirror/lint",
  "@codemirror/search",
  "@codemirror/state",
  "@codemirror/view",
  "@lapis-notes/api > @huggingface/transformers",
  "@lapis-notes/api > @iconify-json/lucide",
  "@lapis-notes/api > @iconify/utils",
  "@lapis-notes/api > @tanstack/virtual-core",
  "@lapis-notes/api > fflate",
  "@lapis-notes/api > i18next",
  "@lapis-notes/api > lodash-es",
  "@lapis-notes/api > lodash-es/debounce",
  "@lapis-notes/api > luxon",
  "@lapis-notes/api > minimatch",
  "@lapis-notes/api > svelte-sonner",
  "@lapis-notes/api > tailwind-merge",
  "@lapis-notes/api > zod",
  "@lapis-notes/api > zod/v3",
  "@lapis-notes/spellcheck > harper.js/binary",
  "@lapis-notes/ui > fuse.js",
  "@lapis-notes/ui > tailwind-merge",
  "@lezer/highlight",
  "@lezer/lr",
  "@lucide/svelte/icons/file-check",
  "@lucide/svelte/icons/apple",
  "@lucide/svelte/icons/app-window",
  "@lucide/svelte/icons/circle-minus",
  "@lucide/svelte/icons/circle-x",
  "@lucide/svelte/icons/loader-circle",
  "@lucide/svelte/icons/terminal",
  "@lucide/svelte/icons/undo-2",
  "@lucide/svelte/icons/space",
  "@lucide/svelte/icons/case-sensitive",
  "@lucide/svelte/icons/arrow-right-left",
  "@lucide/svelte/icons/bookmark",
  "@lucide/svelte/icons/archive",
  "@lucide/svelte/icons/copy",
  "@lucide/svelte/icons/folder-input",
  "@lucide/svelte/icons/folder-open",
  "@lucide/svelte/icons/folder-plus",
  "@lucide/svelte/icons/pen-line",
  "@lucide/svelte/icons/bot",
  "@lucide/svelte/icons/clock-3",
  "@lucide/svelte/icons/cloud-upload",
  "@lucide/svelte/icons/compass",
  "@lucide/svelte/icons/file-code-2",
  "@lucide/svelte/icons/filter-x",
  "@lucide/svelte/icons/smartphone",
  "@lucide/svelte/icons/file-text",
  "@lucide/svelte/icons/history",
  "@lucide/svelte/icons/image-off",
  "@lucide/svelte/icons/layout-grid",
  "@lucide/svelte/icons/list",
  "@lucide/svelte/icons/network",
  "@lucide/svelte/icons/presentation",
  "@lucide/svelte/icons/table-2",
  "@lucide/svelte/icons/chevron-left",
  "@lucide/svelte/icons/x",
  "@lucide/svelte/icons/alert-triangle",
  "@lucide/svelte/icons/arrow-left",
  "@lucide/svelte/icons/arrow-up-circle",
  "@lucide/svelte/icons/book-open",
  "@lucide/svelte/icons/calendar-clock",
  "@lucide/svelte/icons/circle-check",
  "@lucide/svelte/icons/check-circle-2",
  "@lucide/svelte/icons/check",
  "@lucide/svelte/icons/chevron-down",
  "@lucide/svelte/icons/chevron-right",
  "@lucide/svelte/icons/chevron-up",
  "@lucide/svelte/icons/chevrons-up-down",
  "@lucide/svelte/icons/cloud-download",
  "@lucide/svelte/icons/download",
  "@lucide/svelte/icons/external-link",
  "@lucide/svelte/icons/globe-2",
  "@lucide/svelte/icons/monitor",
  "@lucide/svelte/icons/package",
  "@lucide/svelte/icons/power",
  "@lucide/svelte/icons/puzzle",
  "@lucide/svelte/icons/refresh-cw",
  "@lucide/svelte/icons/rotate-ccw",
  "@lucide/svelte/icons/rotate-cw",
  "@lucide/svelte/icons/search",
  "@lucide/svelte/icons/search-x",
  "@lucide/svelte/icons/settings",
  "@lucide/svelte/icons/shield-alert",
  "@lucide/svelte/icons/shield-check",
  "@lucide/svelte/icons/sliders-horizontal",
  "@lucide/svelte/icons/sparkles",
  "@lucide/svelte/icons/tag",
  "@lucide/svelte/icons/trash-2",
  "@lucide/svelte/icons/upload",
  "@lucide/svelte/icons/users-round",
  "@lucide/svelte/icons/badge-check",
  "@lucide/svelte/icons/blocks",
  "@lucide/svelte/icons/bug",
  "@lucide/svelte/icons/circle-alert",
  "@lucide/svelte/icons/circle-off",
  "@lucide/svelte/icons/database",
  "@lucide/svelte/icons/ellipsis",
  "@lucide/svelte/icons/file-code-2",
  "@lucide/svelte/icons/globe",
  "@lucide/svelte/icons/layout-dashboard",
  "@lucide/svelte/icons/list-checks",
  "@lucide/svelte/icons/notebook-tabs",
  "@lucide/svelte/icons/package-search",
  "@lucide/svelte/icons/pencil",
  "@lucide/svelte/icons/spell-check-2",
  "@lucide/svelte/icons/square-dashed-mouse-pointer",
  "@lucide/svelte/icons/triangle-alert",
  "@lucide/svelte/icons/whole-word",
  "@lucide/svelte/icons/wrench",
  "@lucide/svelte/icons/zap",
  "bits-ui",
  "debug",
  "extend",
] as const;

export const storybookPackedDependencyIncludes = [
  ...new Set([...packedDependencyIncludes, ...firstPartyLucideEntries()]),
];
