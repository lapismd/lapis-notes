import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { cp, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startCloudflarePreview } from "./lib/cloudflare-preview.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
// Prove document replacement before exercising the complete production artifact.
await new Promise((resolve, reject) => {
  const child = spawn(
    process.execPath,
    [path.join(root, "scripts/test-page-navigation.mjs")],
    { stdio: "inherit" },
  );
  child.on("error", reject);
  child.on("exit", (code) =>
    code === 0
      ? resolve()
      : reject(new Error(`Page navigation acceptance failed (${code})`)),
  );
});
const fixture = await mkdtemp(path.join(os.tmpdir(), "lapis-pwa-acceptance-"));
await cp(path.join(root, ".cloudflare"), fixture, { recursive: true });
let preview;
let publication = Promise.resolve();
try {
  preview = await startCloudflarePreview(path.join(fixture, "wrangler.json"));
  const initial = await fetch(`${preview.origin}/sw.js`, { cache: "no-store" });
  assert.equal(initial.status, 200);
  const originalEtag = initial.headers.get("etag");
  assert.ok(originalEtag, "Prepared worker must have an ETag");
  await initial.arrayBuffer();
  for (const script of [
    "test-offline-pwa-module.mjs",
    "smoke-cloudflare-web.mjs",
  ])
    await new Promise((resolve, reject) => {
      const child = spawn(
        process.execPath,
        [path.join(root, "scripts", script), preview.origin],
        {
          stdio: ["inherit", "inherit", "inherit", "ipc"],
          env: {
            ...process.env,
            LAPIS_PWA_UPDATE_TEST_SW: path.join(fixture, "assets/sw.js"),
          },
        },
      );
      let requested = false;
      child.on("message", (message) => {
        if (message?.type !== "publish-pwa-update" || requested) return;
        requested = true;
        publication = (async () => {
          // A second deployment gets a fresh asset binding at the same origin.
          // In-place file watching retains stale conditional responses locally.
          const port = Number(new URL(preview.origin).port);
          await preview.close();
          preview = await startCloudflarePreview(
            path.join(fixture, "wrangler.json"),
            { port },
          );
          const updated = await fetch(`${preview.origin}/sw.js`, {
            headers: {
              "If-None-Match": originalEtag,
              "Cache-Control": "max-age=0",
              "Service-Worker": "script",
            },
          });
          assert.equal(
            updated.status,
            200,
            "Second deployment must replace the old conditional worker response",
          );
          assert.ok(updated.headers.get("etag"));
          assert.notEqual(updated.headers.get("etag"), originalEtag);
          await updated.arrayBuffer();
          if (child.connected)
            child.send({ type: "pwa-update-published" }, () => {});
        })().catch((error) => {
          if (child.connected)
            child.send(
              { type: "pwa-update-publication-failed", error: error.message },
              () => {},
            );
        });
      });
      child.on("error", reject);
      child.on("exit", (code) =>
        code === 0
          ? resolve()
          : reject(
              new Error(`Cloudflare artifact acceptance failed (${code})`),
            ),
      );
    });
} finally {
  await publication;
  await preview?.close();
  await rm(fixture, { recursive: true, force: true });
}
