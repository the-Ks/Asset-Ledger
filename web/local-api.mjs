import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import { createServer } from "node:http";

import {
  ASSET_STATUSES,
  ASSET_TYPES,
  AssetNotFoundError,
  AssetValidationError,
} from "./domain/assets.mjs";
import { JsonAssetRepository } from "./storage/json-asset-repository.mjs";

export const LOCAL_HOST = "127.0.0.1";
export const ALL_ROLES = Object.freeze(["super-admin", "senior-admin", "employee"]);
export const WRITE_ROLES = new Set(["super-admin", "senior-admin"]);
export const SECURITY_HEADERS = Object.freeze({
  "Cache-Control": "no-store",
  "Content-Security-Policy": "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
});

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export async function createLocalServer({
  host = LOCAL_HOST,
  port = 0,
  dataFile = resolve(process.cwd(), ".local-data", "assets.json"),
  devToken = randomBytes(24).toString("hex"),
  fallback = null,
} = {}) {
  if (host !== LOCAL_HOST) throw new Error("Local development server must bind to 127.0.0.1");
  const repository = new JsonAssetRepository(dataFile);
  await repository.initialize();
  const server = createServer((request, response) => {
    handleRequest(request, response, { repository, devToken, fallback }).catch((error) => {
      if (!response.headersSent) sendError(response, error);
      else response.destroy();
    });
  });
  return { server, repository, devToken, host, port };
}

async function handleRequest(request, response, context) {
  const pathname = new URL(request.url || "/", `http://${LOCAL_HOST}`).pathname;
  if (!pathname.startsWith("/api/")) {
    if (context.fallback) {
      await context.fallback(request, response);
      return;
    }
    sendError(response, new HttpError(404, "Not found"));
    return;
  }

  try {
    if (pathname === "/api/health" && request.method === "GET") {
      sendJson(response, 200, {
        ok: true,
        mode: "local-development",
        host: LOCAL_HOST,
        persistence: "server-local-file",
        productionReady: false,
      });
      return;
    }

    if (pathname === "/api/session" && request.method === "GET") {
      sendJson(response, 200, {
        mode: "local-development",
        productionReady: false,
        writeToken: context.devToken,
        roles: ALL_ROLES,
        assetTypes: ASSET_TYPES,
        assetStatuses: ASSET_STATUSES,
      });
      return;
    }

    if (pathname === "/api/assets" && request.method === "GET") {
      sendJson(response, 200, { assets: await context.repository.list() });
      return;
    }

    if (pathname === "/api/assets" && request.method === "POST") {
      assertWriteAccess(request, context.devToken);
      const asset = await context.repository.create(await readJsonBody(request));
      sendJson(response, 201, { asset });
      return;
    }

    const assetMatch = pathname.match(/^\/api\/assets\/([^/]+)$/);
    if (assetMatch && request.method === "PUT") {
      assertWriteAccess(request, context.devToken);
      const id = decodeURIComponent(assetMatch[1]);
      const asset = await context.repository.update(id, await readJsonBody(request));
      sendJson(response, 200, { asset });
      return;
    }

    sendError(response, new HttpError(405, "Method not allowed"));
  } catch (error) {
    sendError(response, error);
  }
}

function assertWriteAccess(request, devToken) {
  if (request.headers["x-local-dev-token"] !== devToken) {
    throw new HttpError(401, "Local development authorization required");
  }
  const role = request.headers["x-local-role"];
  if (typeof role !== "string" || !ALL_ROLES.includes(role)) {
    throw new HttpError(400, "A valid local role is required");
  }
  if (!WRITE_ROLES.has(role)) {
    throw new HttpError(403, "This local role cannot write assets");
  }
}

async function readJsonBody(request) {
  if (!String(request.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    throw new HttpError(415, "application/json is required");
  }
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > 1024 * 1024) throw new HttpError(413, "Request body is too large");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Request body must be valid JSON");
  }
}

function sendError(response, error) {
  const statusCode = error?.statusCode || 500;
  if (statusCode >= 500) console.error("Local API error:", error);
  sendJson(response, statusCode, { error: publicErrorMessage(error, statusCode) });
}

function publicErrorMessage(error, statusCode) {
  if (statusCode < 500) return error.message;
  if (error instanceof AssetValidationError || error instanceof AssetNotFoundError) return error.message;
  return "Internal local service error";
}

export function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { ...SECURITY_HEADERS, "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}
