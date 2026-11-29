import {
  createTursoWasmConnection,
  TursoAppDatabase,
  tursoWasmDatabasePath,
} from "../src/lib/storage/turso-app-database";

const vaultId = "turso-browser-upgrade-qualification";
const retainedMeta = {
  accountReference: "synthetic-account",
  cursor: "fixture-cursor",
  enabled: false,
  sequence: 7,
  nullable: null,
};
const notification = {
  id: "retained-notification",
  title: "Retained fixture",
  message: "Synthetic retained data",
  severity: "info" as const,
  source: "qualification",
  createdAt: 1,
  updatedAt: 1,
  read: false,
  cleared: false,
};
const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
const openDatabase = () =>
  new TursoAppDatabase(vaultId, {
    kind: "turso-wasm",
    connectionFactory: () =>
      createTursoWasmConnection(tursoWasmDatabasePath(vaultId)),
  });

async function busyRetry() {
  const path = `qualification-busy-${crypto.randomUUID()}.turso`;
  const owner = await createTursoWasmConnection(path);
  const contender = await createTursoWasmConnection(path);
  let finished = false;
  try {
    await owner.exec(
      "CREATE TABLE qualifier (id INTEGER PRIMARY KEY, value TEXT)",
    );
    await owner.exec("BEGIN IMMEDIATE");
    await owner.run("INSERT INTO qualifier (value) VALUES (?)", "owner");
    await contender.exec("PRAGMA busy_timeout = 200");
    const started = performance.now();
    const attempt = contender
      .run("INSERT INTO qualifier (value) VALUES (?)", "contender")
      .then(
        () => {
          finished = true;
          return { status: "written", error: "" };
        },
        (error) => {
          finished = true;
          return { status: "rejected", error: String(error) };
        },
      );
    const result = await Promise.race([
      attempt,
      pause(2000).then(() => ({
        status: "pending",
        error: "Statement did not settle without unrelated I/O",
      })),
    ]);
    return { ...result, elapsedMs: performance.now() - started };
  } finally {
    await owner.exec("ROLLBACK");
    // The old driver's intentionally parked statement must not strand test cleanup.
    if (finished) await contender.close();
    await owner.close();
  }
}

async function seedLegacy() {
  const database = openDatabase();
  await database.open();
  await database.setMeta("qualification:retained", retainedMeta);
  await database.upsertNotification(notification);
  const revision = await database.getChangeRevision();
  await database.close();
  const root = await navigator.storage.getDirectory();
  const path = tursoWasmDatabasePath(vaultId);
  const files = [];
  for (const name of [path, `${path}-wal`]) {
    try {
      const file = await (await root.getFileHandle(name)).getFile();
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      for (let offset = 0; offset < bytes.length; offset += 32768)
        binary += String.fromCharCode(
          ...bytes.subarray(offset, offset + 32768),
        );
      files.push({ name, base64: btoa(binary) });
    } catch (error) {
      if ((error as DOMException).name !== "NotFoundError") throw error;
    }
  }
  return {
    driverVersion: "0.7.2",
    vaultId,
    revision,
    meta: retainedMeta,
    notifications: [notification],
    files,
  };
}

async function reopenLegacy(fixture: Awaited<ReturnType<typeof seedLegacy>>) {
  const root = await navigator.storage.getDirectory();
  const path = tursoWasmDatabasePath(vaultId);
  if (fixture.vaultId !== vaultId || fixture.driverVersion !== "0.7.2")
    throw Error("Unexpected retained fixture identity");
  for (const file of fixture.files) {
    if (![path, `${path}-wal`].includes(file.name))
      throw Error("Unexpected retained fixture file");
    const writable = await (
      await root.getFileHandle(file.name, { create: true })
    ).createWritable();
    await writable.write(
      Uint8Array.from(atob(file.base64), (char) => char.charCodeAt(0)),
    );
    await writable.close();
  }
  const database = openDatabase();
  await database.open();
  try {
    return {
      meta: await database.getMeta("qualification:retained"),
      notifications: await database.listNotifications(),
      revision: await database.getChangeRevision(),
    };
  } finally {
    await database.close();
  }
}

Object.assign(globalThis, {
  storageQualification: { busyRetry, seedLegacy, reopenLegacy },
});
document.querySelector("main")!.textContent =
  "Isolated storage qualification ready";
