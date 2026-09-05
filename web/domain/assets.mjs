import { randomUUID } from "node:crypto";

export const ASSET_TYPES = Object.freeze({
  physical: "实物资产",
  digital: "数字资产",
  "software-license": "软件授权",
  vehicle: "车辆",
  equipment: "设备",
});

export const ASSET_STATUSES = Object.freeze({
  "in-use": "使用中",
  maintenance: "维修中",
  retired: "已退出",
});

const MAX_LENGTHS = Object.freeze({
  name: 80,
  custodian: 40,
  location: 80,
  notes: 240,
});

export class AssetValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AssetValidationError";
    this.statusCode = 400;
  }
}

export class AssetNotFoundError extends Error {
  constructor(id) {
    super(`Asset not found: ${id}`);
    this.name = "AssetNotFoundError";
    this.statusCode = 404;
  }
}

function hasOwn(value, key) {
  return value !== null && typeof value === "object" && Object.hasOwn(value, key);
}

function stringField(input, key, { required = false, maxLength = MAX_LENGTHS[key], partial = false } = {}) {
  if (partial && !hasOwn(input, key)) return undefined;
  if (!hasOwn(input, key)) {
    if (required) throw new AssetValidationError(`${key} is required`);
    return "";
  }
  const value = input[key];
  if (typeof value !== "string") throw new AssetValidationError(`${key} must be a string`);
  const trimmed = value.trim();
  if (required && trimmed.length === 0) throw new AssetValidationError(`${key} is required`);
  if (trimmed.length > maxLength) throw new AssetValidationError(`${key} exceeds ${maxLength} characters`);
  return trimmed;
}

function enumField(input, key, options, { required = false, partial = false } = {}) {
  if (partial && !hasOwn(input, key)) return undefined;
  const value = input[key];
  if (typeof value !== "string" || !Object.hasOwn(options, value)) {
    throw new AssetValidationError(`${key} is invalid`);
  }
  return value;
}

function dateField(input, key, { partial = false } = {}) {
  if (partial && !hasOwn(input, key)) return undefined;
  const value = input[key] ?? "";
  if (typeof value !== "string" || (value !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(value))) {
    throw new AssetValidationError(`${key} must use YYYY-MM-DD`);
  }
  return value;
}

function amountField(input, { partial = false } = {}) {
  if (partial && !hasOwn(input, "value")) return undefined;
  const value = input.value ?? 0;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new AssetValidationError("value must be a finite number greater than or equal to 0");
  }
  return Math.round(value * 100) / 100;
}

export function validateAssetPayload(input, { partial = false } = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AssetValidationError("asset payload must be an object");
  }
  const value = {
    name: stringField(input, "name", { required: !partial, partial }),
    type: enumField(input, "type", ASSET_TYPES, { required: !partial, partial }),
    status: enumField(input, "status", ASSET_STATUSES, { required: !partial, partial }),
    acquisitionDate: dateField(input, "acquisitionDate", { partial }),
    value: amountField(input, { partial }),
    custodian: stringField(input, "custodian", { partial }),
    location: stringField(input, "location", { partial }),
    notes: stringField(input, "notes", { partial }),
  };
  if (partial && Object.values(value).every((item) => item === undefined)) {
    throw new AssetValidationError("at least one asset field is required");
  }
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined));
}

export function createAssetRecord(input, { now = () => new Date(), idFactory = () => `AST-${randomUUID().slice(0, 8).toUpperCase()}` } = {}) {
  const fields = validateAssetPayload(input);
  const timestamp = now().toISOString();
  return {
    id: idFactory(),
    ...fields,
    acquisitionDate: fields.acquisitionDate || "",
    value: fields.value ?? 0,
    custodian: fields.custodian || "",
    location: fields.location || "",
    notes: fields.notes || "",
    createdAt: timestamp,
    updatedAt: timestamp,
    demo: input.demo === true,
  };
}

export function updateAssetRecord(existing, input, { now = () => new Date() } = {}) {
  const fields = validateAssetPayload(input, { partial: true });
  return {
    ...existing,
    ...fields,
    updatedAt: now().toISOString(),
  };
}

export function normalizeStoredAsset(input) {
  if (!input || typeof input !== "object" || typeof input.id !== "string" || input.id.trim() === "") {
    throw new AssetValidationError("stored asset id is invalid");
  }
  const fields = validateAssetPayload(input);
  if (typeof input.createdAt !== "string" || typeof input.updatedAt !== "string") {
    throw new AssetValidationError("stored asset timestamps are invalid");
  }
  return {
    id: input.id,
    ...fields,
    acquisitionDate: fields.acquisitionDate || "",
    value: fields.value ?? 0,
    custodian: fields.custodian || "",
    location: fields.location || "",
    notes: fields.notes || "",
    createdAt: input.createdAt,
    updatedAt: input.updatedAt,
    demo: input.demo === true,
  };
}
