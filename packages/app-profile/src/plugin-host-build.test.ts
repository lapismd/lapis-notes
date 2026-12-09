import { describe, expect, it, vi } from "vitest";
// Exercise host map construction using the owning generated public catalogue.
vi.mock(
  "@lapis-notes/api/plugin-host-modules",
  async () =>
    import("../../api/src/lib/generated/plugin-host-modules.schema.generated"),
);
import {
  rendererPluginImportMap,
  resolvePluginHostModule,
  loadPluginHostModule,
} from "./plugin-host-build";

describe("Notebook public renderer host modules", () => {
  it.each([
    "@codemirror/lang-markdown",
    "@lapis-notes/markdown",
    "@lapismd/design-core/shadcn/canvas-table",
    "@lapismd/design-core/shadcn/filter-builder",
    "@lapis-notes/ui/search",
    "@lapismd/design-core/shadcn/toggle-group",
    "@lapismd/design-core/shadcn/column-canvas",
    "@lapismd/design-core/forms",
    "@lapismd/design-core/forms/FormField.svelte",
    "@lapismd/design-core/shell",
    "@lapismd/design-core/workspace/settings",
    "@lapismd/mira/preview",
    "@lapismd/mira-editor",
    "@dnd-kit/svelte/sortable",
    "bits-ui",
    "yaml",
  ])("exposes %s through a build-owned import map", (specifier) => {
    const url = rendererPluginImportMap.imports[specifier];
    expect(url).toMatch(/^\/plugin-host-.*\.js$/);
    const id = resolvePluginHostModule(url);
    expect(id).toBeTruthy();
    expect(loadPluginHostModule(id!)).toContain(
      `export * from ${JSON.stringify(specifier)}`,
    );
  });
  it("re-exports the default of shared Svelte component entries", () => {
    const id = resolvePluginHostModule(
      rendererPluginImportMap.imports[
        "@lapismd/design-core/forms/FormField.svelte"
      ],
    );
    expect(loadPluginHostModule(id!)).toContain(
      'export { default } from "@lapismd/design-core/forms/FormField.svelte"',
    );
  });
  it("derives virtual module names without file extensions", () => {
    for (const url of Object.values(rendererPluginImportMap.imports))
      expect(url).toMatch(/^\/plugin-host-[A-Za-z0-9-]+\.js$/);
  });
  it("keeps stylesheets, tokens, demos and unlisted packages out of the map", () => {
    for (const specifier of [
      "@lapismd/design-core/styles.css",
      "@lapismd/design-core/forms/tokens",
      "@lapismd/design-core/workspace/demo",
      "@lapismd/design-core/storybook/catalog-layout",
      "@lapismd/mira/styles.css",
      "@lucide/svelte",
      "luxon",
    ])
      expect(rendererPluginImportMap.imports[specifier]).toBeUndefined();
  });
  it("rejects unlisted/private imports and preserves a shared API module", () => {
    expect(
      resolvePluginHostModule("@lapismd/design-core/private/notebook"),
    ).toBeUndefined();
    expect(rendererPluginImportMap.imports["@lapis-notes/api"]).toBe(
      "/plugin-host-api.js",
    );
  });
});
