import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { readdir } from "node:fs/promises";
const origin = process.argv[2];
if (!origin) throw Error("Pass the prepared PWA preview origin");
const chunks = (
  await readdir(new URL("../.cloudflare/assets/assets/", import.meta.url))
).filter((name) => name.startsWith("workbox-window") && name.endsWith(".js"));
assert.equal(chunks.length, 1, "Expected one built Workbox client module");
const [chunk] = chunks;
const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  await context.route(origin + "/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html>Offline module probe",
      headers: {
        "cross-origin-opener-policy": "same-origin",
        "cross-origin-embedder-policy": "require-corp",
      },
    }),
  );
  const page = await context.newPage();
  await page.goto(origin);
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/sw.js");
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  const result = await page.evaluate(async (chunk) => {
    const module = await import("/assets/" + chunk);
    return typeof module.Workbox;
  }, chunk);
  if (result !== "function") throw Error("Workbox client unavailable");
  console.log("PASS_OFFLINE_WORKBOX_IMPORT", chunk);
} finally {
  await browser.close();
}
