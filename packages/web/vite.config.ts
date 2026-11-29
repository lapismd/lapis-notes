import {
  rendererPluginHostInputs,
  resolvePluginHostModule,
  loadPluginHostModule,
} from "@lapis-notes/app-profile/plugin-host-build";
import { tursoBundleBuildPlugin } from "@lapis-notes/api/build/vite";
import tailwindcss from "@tailwindcss/vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { realpathSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, searchForWorkspaceRoot, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import {
  rendererOptimizeDependencyExclusions,
  rendererOptimizeDependencyInclusions,
  rendererPluginImportMap,
  rendererSvelteOptions,
} from "./src/renderer-config";
import { matchesWebPluginAssetRequest } from "./src/plugin-asset-route";

export {
  rendererOptimizeDependencyExclusions,
  rendererOptimizeDependencyInclusions,
  rendererPluginImportMap,
  rendererSvelteOptions,
} from "./src/renderer-config";

// Keep these host-build values aligned with the public plugin-asset contract.
// Importing the browser API package while Vite evaluates its Node config would
// execute the packaged ESM entry before Vite can resolve its extensionless
// Svelte-package imports.
const WEB_PLUGIN_ASSET_CACHE_NAME = "lapis-plugin-assets-v1";

const packageRoot = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = searchForWorkspaceRoot(packageRoot);
const linkedDesignCoreRoot = realpathSync(
  path.join(packageRoot, "node_modules", "@lapismd", "design-core"),
);
const linkedMiraWorkspaceRoot = searchForWorkspaceRoot(
  realpathSync(path.join(workspaceRoot, "node_modules", "@lapismd", "mira")),
);
const crossOriginIsolationHeaders = {
  "Cross-Origin-Embedder-Policy": "require-corp",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function isWasmRequest(url: string | undefined): boolean {
  const pathname = (url ?? "").split("?")[0] ?? "";
  return pathname.endsWith(".wasm");
}

function applyWasmResponseHeaders(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
): void {
  if (!isWasmRequest(req.url)) {
    next();
    return;
  }
  const originalSetHeader = res.setHeader.bind(res);
  res.setHeader = ((
    name: string,
    value: number | string | readonly string[],
  ) => {
    if (name.toLowerCase() === "content-type") {
      return originalSetHeader("Content-Type", "application/wasm");
    }
    return originalSetHeader(name, value);
  }) as typeof res.setHeader;
  res.setHeader("Content-Type", "application/wasm");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  next();
}

function wasmHeadersPlugin(): Plugin {
  return {
    name: "lapis-wasm-headers",
    configureServer(server) {
      server.middlewares.use(applyWasmResponseHeaders);
    },
    configurePreviewServer(server) {
      server.middlewares.use(applyWasmResponseHeaders);
    },
  };
}

function pluginHostImportMapPlugin(): Plugin {
  return {
    name: "lapis-plugin-host-import-map",
    resolveId(id) {
      return resolvePluginHostModule(id);
    },
    load(id) {
      return loadPluginHostModule(id);
    },
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const pathname = request.url?.split("?", 1)[0];
        const id = pathname && resolvePluginHostModule(pathname);
        if (id) request.url = "/@id/__x00__" + id.slice(1);
        next();
      });
    },
    transformIndexHtml() {
      return [
        {
          tag: "script",
          attrs: { type: "importmap" },
          children: JSON.stringify(rendererPluginImportMap),
          injectTo: "head-prepend",
        },
      ];
    },
  };
}
const rendererSingletonPackages = [
  "@lapis-notes/api",
  "@codemirror/state",
  "@codemirror/view",
  "@codemirror/language",
  "@codemirror/commands",
  "@codemirror/autocomplete",
  "@codemirror/search",
  "@codemirror/lint",
  "@lezer/common",
  "@lezer/highlight",
  "@lezer/markdown",
  "@lezer/lr",
  "svelte",
];

const pwaPlugin = VitePWA({
  injectRegister: false,
  registerType: "prompt",
  includeAssets: [
    "favicon.svg",
    "apple-touch-icon.png",
    "pwa-1024x1024.png",
    "pwa-1024x1024-maskable.png",
  ],
  manifest: {
    id: "/",
    name: "Lapis Notes",
    short_name: "Lapis",
    description: "Installable offline-first Lapis Notes web app.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone"],
    background_color: "#f6f6f6",
    theme_color: "#f6f6f6",
    protocol_handlers: [{ protocol: "web+lapis", url: "/open?url=%s" }],
    icons: [
      {
        src: "favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
      { src: "pwa-1024x1024.png", sizes: "1024x1024", type: "image/png" },
      {
        src: "pwa-512x512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "pwa-1024x1024-maskable.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  },
  workbox: {
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: false,
    maximumFileSizeToCacheInBytes: 50 * 1024 * 1024,
    navigateFallback: "index.html",
    globPatterns: [
      "**/*.{js,css,html,ico,png,svg,webmanifest,woff2,woff,ttf,wasm}",
    ],
    // Exclude generated root workers, while precaching assets/workbox-window*.js.
    globIgnores: ["sw.js", "workbox-*.js"],
    runtimeCaching: [
      {
        urlPattern: matchesWebPluginAssetRequest,
        handler: "CacheOnly",
        options: { cacheName: WEB_PLUGIN_ASSET_CACHE_NAME },
      },
    ],
  },
  devOptions: { enabled: false, type: "module" },
});

export default defineConfig(({ mode }) => ({
  envPrefix: ["VITE_"],
  define: {
    __LAPIS_SERVER_MODE__: JSON.stringify(
      mode === "server" || mode === "server-rust",
    ),
    "import.meta.env.VITE_APP_COMMIT_HASH": JSON.stringify(
      process.env.LAPIS_BUILD_COMMIT ?? "local",
    ),
  },
  plugins: [
    tursoBundleBuildPlugin(),
    pluginHostImportMapPlugin(),
    wasmHeadersPlugin(),
    svelte(rendererSvelteOptions),
    tailwindcss(),
    ...(mode === "server" || mode === "server-rust" ? [] : [pwaPlugin]),
  ],
  server: {
    port: 4174,
    strictPort: true,
    proxy:
      mode === "server" || mode === "server-rust"
        ? {
            "/api/v3": {
              target:
                process.env.LAPIS_RUST_SERVER_URL ?? "http://127.0.0.1:4810",
              changeOrigin: false,
            },
            "/__lapis/plugins": {
              target:
                process.env.LAPIS_RUST_SERVER_URL ?? "http://127.0.0.1:4810",
              changeOrigin: false,
            },
          }
        : undefined,
    headers: crossOriginIsolationHeaders,
    fs: {
      allow: [workspaceRoot, linkedDesignCoreRoot, linkedMiraWorkspaceRoot],
    },
  },
  preview: {
    port: 4174,
    strictPort: true,
    proxy:
      mode === "server" || mode === "server-rust"
        ? {
            "/api/v3": {
              target:
                process.env.LAPIS_RUST_SERVER_URL ?? "http://127.0.0.1:4810",
              changeOrigin: false,
            },
            "/__lapis/plugins": {
              target:
                process.env.LAPIS_RUST_SERVER_URL ?? "http://127.0.0.1:4810",
              changeOrigin: false,
            },
          }
        : undefined,
    headers: crossOriginIsolationHeaders,
  },
  worker: { format: "es", plugins: () => [tursoBundleBuildPlugin()] },
  optimizeDeps: {
    exclude: [...rendererOptimizeDependencyExclusions],
    include: [...rendererOptimizeDependencyInclusions],
  },
  assetsInclude: ["**/*.wasm"],
  resolve: { dedupe: rendererSingletonPackages },
  build: {
    target: "es2022",
    sourcemap: false,
    minify: false,
    reportCompressedSize: false,
    outDir:
      mode === "server" || mode === "server-rust" ? "dist-rust-server" : "dist",
    rollupOptions: {
      preserveEntrySignatures: "strict",
      input: {
        index: path.resolve(packageRoot, "index.html"),
        ...rendererPluginHostInputs,
      },
      output: {
        entryFileNames(chunk) {
          return chunk.name.startsWith("plugin-host-")
            ? `${chunk.name}.js`
            : "assets/[name]-[hash].js";
        },
      },
    },
  },
}));
