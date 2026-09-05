import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const WEB_ROOT = fileURLToPath(new URL("./", import.meta.url));
const HOST = "127.0.0.1";
const DEFAULT_PORT = 4174;
const requestedPort = Number.parseInt(process.env.ASSET_LEDGER_PORT || "", 10);
const PORT = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort < 65536
  ? requestedPort
  : DEFAULT_PORT;

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const SECURITY_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Security-Policy": "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { ...SECURITY_HEADERS, "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function safeFilePath(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, `http://${HOST}`).pathname);
  } catch {
    return null;
  }
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const candidate = normalize(join(WEB_ROOT, requestedPath));
  const rootWithSeparator = WEB_ROOT.endsWith(sep) ? WEB_ROOT : `${WEB_ROOT}${sep}`;
  return candidate === WEB_ROOT || candidate.startsWith(rootWithSeparator) ? candidate : null;
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }

  if (request.url === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      mode: "local-development",
      host: HOST,
      persistence: "browser-local-storage",
      productionReady: false,
    });
    return;
  }

  const filePath = safeFilePath(request.url || "/");
  if (!filePath) {
    sendJson(response, 400, { error: "Invalid path" });
    return;
  }

  try {
    const content = await readFile(filePath);
    const headers = {
      ...SECURITY_HEADERS,
      "Content-Type": CONTENT_TYPES[extname(filePath)] || "application/octet-stream",
    };
    response.writeHead(200, headers);
    if (request.method === "HEAD") response.end();
    else response.end(content);
  } catch (error) {
    if (error?.code === "ENOENT") {
      sendJson(response, 404, { error: "Not found" });
      return;
    }
    sendJson(response, 500, { error: "Unable to read local web asset" });
  }
});

server.on("error", (error) => {
  if (error?.code === "EADDRINUSE") {
    console.error(`Local web port ${PORT} is already in use. Set ASSET_LEDGER_PORT to another local port.`);
  } else {
    console.error("Local web server error:", error);
  }
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`Asset Ledger local web slice: http://${HOST}:${PORT}`);
  console.log("Local-only mode: browser storage is used; no cloud server or production auth is configured.");
});

function closeServer(signal) {
  console.log(`Received ${signal}; closing local web server.`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => closeServer("SIGINT"));
process.on("SIGTERM", () => closeServer("SIGTERM"));
