import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, test } from "node:test";

import { createLocalServer } from "../web/local-api.mjs";

const runningServers = [];

afterEach(async () => {
  await Promise.all(runningServers.splice(0).map(async ({ server, directory }) => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  }));
});

async function startServer() {
  const directory = await mkdtemp(join(tmpdir(), "asset-ledger-api-"));
  const runtime = await createLocalServer({
    host: "127.0.0.1",
    port: 0,
    dataFile: join(directory, "assets.json"),
    devToken: "test-local-token",
  });
  await new Promise((resolve) => runtime.server.listen(0, "127.0.0.1", resolve));
  runningServers.push({ server: runtime.server, directory });
  const { port } = runtime.server.address();
  return { baseUrl: `http://127.0.0.1:${port}`, token: runtime.devToken };
}

async function readJson(response) {
  return { status: response.status, body: await response.json() };
}

test("local API exposes an empty single-organization asset register", async () => {
  const { baseUrl } = await startServer();

  const health = await readJson(await fetch(`${baseUrl}/api/health`));
  assert.equal(health.status, 200);
  assert.equal(health.body.mode, "local-development");
  assert.equal(health.body.persistence, "server-local-file");

  const assets = await readJson(await fetch(`${baseUrl}/api/assets`));
  assert.equal(assets.status, 200);
  assert.deepEqual(assets.body, { assets: [] });
});

test("local API denies asset writes without the development authorization headers", async () => {
  const { baseUrl } = await startServer();
  const response = await readJson(await fetch(`${baseUrl}/api/assets`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "未授权记录", type: "equipment", status: "in-use" }),
  }));

  assert.equal(response.status, 401);
  assert.equal(response.body.error, "Local development authorization required");
});

test("a senior administrator can create an asset and read it back from server storage", async () => {
  const { baseUrl, token } = await startServer();
  const response = await readJson(await fetch(`${baseUrl}/api/assets`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-local-dev-token": token,
      "x-local-role": "senior-admin",
    },
    body: JSON.stringify({
      name: "本地验收设备",
      type: "equipment",
      status: "in-use",
      acquisitionDate: "2026-09-05",
      value: 12800.5,
      custodian: "员工 A",
      location: "一楼工作区",
    }),
  }));

  assert.equal(response.status, 201);
  assert.match(response.body.asset.id, /^AST-/);
  assert.equal(response.body.asset.value, 12800.5);

  const list = await readJson(await fetch(`${baseUrl}/api/assets`));
  assert.equal(list.status, 200);
  assert.equal(list.body.assets.length, 1);
  assert.equal(list.body.assets[0].name, "本地验收设备");
});

test("employee cannot write assets even with a valid local development token", async () => {
  const { baseUrl, token } = await startServer();
  const response = await readJson(await fetch(`${baseUrl}/api/assets`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-local-dev-token": token,
      "x-local-role": "employee",
    },
    body: JSON.stringify({ name: "员工直接建账", type: "physical", status: "in-use" }),
  }));

  assert.equal(response.status, 403);
  assert.equal(response.body.error, "This local role cannot write assets");
});

test("server rejects invalid asset values before persistence", async () => {
  const { baseUrl, token } = await startServer();
  const response = await readJson(await fetch(`${baseUrl}/api/assets`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-local-dev-token": token,
      "x-local-role": "super-admin",
    },
    body: JSON.stringify({ name: "错误金额", type: "equipment", status: "in-use", value: -1 }),
  }));

  assert.equal(response.status, 400);
  assert.match(response.body.error, /value must be/);
  const list = await readJson(await fetch(`${baseUrl}/api/assets`));
  assert.deepEqual(list.body, { assets: [] });
});

test("administrator can update an existing asset without changing its identity", async () => {
  const { baseUrl, token } = await startServer();
  const headers = {
    "content-type": "application/json",
    "x-local-dev-token": token,
    "x-local-role": "super-admin",
  };
  const created = await readJson(await fetch(`${baseUrl}/api/assets`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name: "待更新设备", type: "equipment", status: "in-use", value: 100 }),
  }));
  const id = created.body.asset.id;

  const updated = await readJson(await fetch(`${baseUrl}/api/assets/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ name: "已更新设备", status: "maintenance", value: 120 }),
  }));

  assert.equal(updated.status, 200);
  assert.equal(updated.body.asset.id, id);
  assert.equal(updated.body.asset.name, "已更新设备");
  assert.equal(updated.body.asset.status, "maintenance");
  assert.equal(updated.body.asset.value, 120);
});
