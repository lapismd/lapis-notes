import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { gzipSync, gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { createServer } from "vite";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("../", import.meta.url));
const fixtureUrl = new URL(
  "../packages/api/fixtures/turso-0.7.2/application.json.gz",
  import.meta.url,
);
async function bounded(operation, ms = 10000) {
  let timer;
  try {
    return await Promise.race([
      operation,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(Error("Browser storage operation did not settle")),
          ms,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
const seed = process.argv.length === 3 && process.argv[2] === "--seed-legacy";
if (process.argv.length !== 2 && !seed)
  throw Error("Use no arguments or explicit --seed-legacy");
const server = await createServer({
  configFile: `${root}/scripts/metadata-performance-vite.config.ts`,
  server: { host: "127.0.0.1", port: 0 },
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch();
  const address = server.httpServer.address();
  assert.equal(typeof address, "object");
  async function page() {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(
      `http://127.0.0.1:${address.port}/storage-qualification.html`,
    );
    await page.waitForFunction(() => !!globalThis.storageQualification);
    assert.equal(await page.evaluate(() => crossOriginIsolated), true);
    return { context, page };
  }
  if (seed) {
    const pkg = JSON.parse(
      await readFile(
        new URL("../packages/api/package.json", import.meta.url),
        "utf8",
      ),
    );
    assert.equal(pkg.dependencies["@tursodatabase/database-wasm"], "0.7.2");
    await assert.rejects(access(fixtureUrl));
    const opened = await page();
    try {
      const fixture = await bounded(
        opened.page.evaluate(() =>
          globalThis.storageQualification.seedLegacy(),
        ),
        20000,
      );
      fixture.files = fixture.files.map((file) => ({
        ...file,
        sha256: createHash("sha256")
          .update(Buffer.from(file.base64, "base64"))
          .digest("hex"),
      }));
      await mkdir(fileURLToPath(new URL(".", fixtureUrl)), { recursive: true });
      await writeFile(fixtureUrl, gzipSync(JSON.stringify(fixture) + "\n"));
      console.log(
        "Seeded retained application data with released WASM driver 0.7.2",
      );
    } finally {
      await opened.context.close();
    }
  } else {
    await test("real OPFS busy retry settles without unrelated I/O", async () => {
      const opened = await page();
      try {
        const result = await bounded(
          opened.page.evaluate(() =>
            globalThis.storageQualification.busyRetry(),
          ),
        );
        assert.equal(result.status, "rejected", result.error);
        assert.match(result.error, /locked|busy/i);
      } finally {
        await opened.context.close();
      }
    });
    await test("real browser provider retains 0.7.2 application data and revision", async () => {
      const fixture = JSON.parse(
        gunzipSync(await readFile(fixtureUrl)).toString("utf8"),
      );
      assert.equal(fixture.driverVersion, "0.7.2");
      assert.ok(fixture.files.length > 0);
      for (const file of fixture.files)
        assert.equal(
          createHash("sha256")
            .update(Buffer.from(file.base64, "base64"))
            .digest("hex"),
          file.sha256,
        );
      const opened = await page();
      try {
        const result = await bounded(
          opened.page.evaluate(
            (fixture) => globalThis.storageQualification.reopenLegacy(fixture),
            fixture,
          ),
          20000,
        );
        assert.deepEqual(result, {
          meta: fixture.meta,
          notifications: fixture.notifications,
          revision: fixture.revision,
        });
      } finally {
        await opened.context.close();
      }
    });
  }
} finally {
  await browser?.close();
  await server.close();
}
