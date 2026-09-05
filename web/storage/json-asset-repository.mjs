import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";

import {
  AssetNotFoundError,
  createAssetRecord,
  normalizeStoredAsset,
  updateAssetRecord,
} from "../domain/assets.mjs";

export class JsonAssetRepository {
  #filePath;
  #queue = Promise.resolve();

  constructor(filePath) {
    this.#filePath = filePath;
  }

  async initialize() {
    await mkdir(dirname(this.#filePath), { recursive: true });
    try {
      await readFile(this.#filePath, "utf8");
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      await this.#write([]);
    }
  }

  list() {
    return this.#enqueue(() => this.#read());
  }

  create(input) {
    return this.#enqueue(async () => {
      const assets = await this.#read();
      const asset = createAssetRecord(input);
      await this.#write([...assets, asset]);
      return asset;
    });
  }

  update(id, input) {
    return this.#enqueue(async () => {
      const assets = await this.#read();
      const index = assets.findIndex((asset) => asset.id === id);
      if (index === -1) throw new AssetNotFoundError(id);
      const updated = updateAssetRecord(assets[index], input);
      const next = [...assets];
      next[index] = updated;
      await this.#write(next);
      return updated;
    });
  }

  #enqueue(task) {
    const result = this.#queue.then(task, task);
    this.#queue = result.catch(() => undefined);
    return result;
  }

  async #read() {
    const raw = await readFile(this.#filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Asset data file must contain an array");
    return parsed.map(normalizeStoredAsset);
  }

  async #write(assets) {
    const temporaryPath = `${this.#filePath}.${process.pid}.${randomUUID()}.tmp`;
    try {
      await writeFile(temporaryPath, `${JSON.stringify(assets, null, 2)}\n`, "utf8");
      await rename(temporaryPath, this.#filePath);
    } finally {
      await unlink(temporaryPath).catch(() => undefined);
    }
  }
}
