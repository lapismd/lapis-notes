import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { chromium } from "@playwright/test";
import ts from "typescript";

// Exercise the owning helper in real documents; a mocked intercept() cannot
// detect that the Navigation API converts a document load into SPA navigation.
const source = await readFile(
  new URL("../packages/web/src/page-owned-vault-session.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  },
}).outputText;
let generation = 0;
const barriers = new Map();
const closeCounts = new Map();
const server = createServer(async (request, response) => {
  if (request.url === "/ownership.js") {
    response.setHeader("content-type", "text/javascript");
    response.end(compiled);
    return;
  }
  if (request.url.startsWith("/close?")) {
    const owner = new URL(request.url, "http://localhost").searchParams.get(
      "owner",
    );
    closeCounts.set(owner, (closeCounts.get(owner) ?? 0) + 1);
    const barrier = barriers.get(owner);
    if (barrier) {
      barrier.started();
      await barrier.finished;
    }
    response.end("closed");
    return;
  }
  response.setHeader("content-type", "text/html");
  response.setHeader("cache-control", "no-store");
  const documentId = ++generation;
  response.end(`<!doctype html><div id="generation">${documentId}</div>
    <a href="/next?own=1">Next document</a><script type="module">
    import { ownPageVaultSession } from '/ownership.js';
    if (location.search.includes('own=1')) {
      ownPageVaultSession({ close: async () => { await fetch('/close?owner=${documentId}', { keepalive: true }); } });
    }
    document.documentElement.dataset.ready = 'true';</script>`);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch();
  for (const mode of [
    "control-reload",
    "owned-reload",
    "owned-location-reload",
    "owned-link",
    "owned-replace",
  ]) {
    await test(
      `full document navigation: ${mode}`,
      { timeout: 15000 },
      async () => {
        const context = await browser.newContext();
        const page = await context.newPage();
        let navigation;
        let timer;
        let finishClose;
        let first;
        try {
          await page.goto(`${origin}/?own=${mode.startsWith("owned") ? 1 : 0}`);
          await page.waitForFunction(
            () => document.documentElement.dataset.ready === "true",
          );
          first = await page.locator("#generation").textContent();
          const historyLength = await page.evaluate(() => history.length);
          const finished = new Promise((resolve) => {
            finishClose = resolve;
          });
          const closing = new Promise((resolve, reject) => {
            barriers.set(first, { started: resolve, finished });
            timer = setTimeout(
              () =>
                reject(Error("navigation did not close its database owner")),
              5000,
            );
          });
          // The control has no close request. Keep its unused barrier handled.
          void closing.catch(() => {});
          if (mode === "owned-link")
            navigation = page.getByRole("link").click();
          else if (mode === "owned-location-reload")
            navigation = page.evaluate(() => {
              setTimeout(() => location.reload(), 0);
            });
          else if (mode === "owned-replace")
            navigation = page.evaluate(() => {
              setTimeout(() => location.replace("/next?own=1"), 0);
            });
          else navigation = page.reload();
          void navigation.catch(() => {});
          if (mode.startsWith("owned")) {
            await closing;
            assert.equal(
              closeCounts.get(first),
              1,
              "owner close must start once",
            );
            // CDP reload uses pagehide, which cannot hold document navigation.
            if (mode !== "owned-reload") {
              assert.equal(
                await page.locator("#generation").textContent(),
                first,
                "old document must remain while close is pending",
              );
            }
            finishClose();
          }
          await navigation;
          await page.waitForFunction(
            (first) =>
              document.documentElement.dataset.ready === "true" &&
              document.querySelector("#generation")?.textContent !== first,
            first,
            { timeout: 5000 },
          );
          assert.equal(
            await page.evaluate(() => history.length),
            historyLength + (mode === "owned-link" ? 1 : 0),
          );
        } finally {
          clearTimeout(timer);
          barriers.delete(first);
          finishClose?.();
          await context.close();
          await navigation?.catch(() => {});
        }
      },
    );
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
