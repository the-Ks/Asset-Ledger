import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { createLocalServer, LOCAL_HOST, SECURITY_HEADERS, sendJson } from "./local-api.mjs";

const WEB_ROOT = fileURLToPath(new URL("./", import.meta.url));
const DEFAULT_PORT = 4174;
const requestedPort = Number.parseInt(process.env.ASSET_LEDGER_PORT || "", 10);
const PORT = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort < 65536
  ? requestedPort
  : DEFAULT_PORT;
const DATA_FILE = process.env.ASSET_LEDGER_DATA_FILE
  ? resolve(process.env.ASSET_LEDGER_DATA_FILE)
  : resolve(process.cwd(), ".local-data", "assets.json");

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function safeFilePath(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, `http://${LOCAL_HOST}`).pathname);
  } catch {
    return null;
  }
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const candidate = normalize(join(WEB_ROOT, requestedPath));
  const rootWithSeparator = WEB_ROOT.endsWith(sep) ? WEB_ROOT : `${WEB_ROOT}${sep}`;
  return candidate === WEB_ROOT || candidate.startsWith(rootWithSeparator) ? candidate : null;
}

async function serveStatic(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }
  const filePath = safeFilePath(request.url || "/");
  if (!filePath) {
    sendJson(response, 400, { error: "Invalid path" });
    return;
  }
  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": CONTENT_TYPES[extname(filePath)] || "application/octet-stream",
    });
    if (request.method === "HEAD") response.end();
    else response.end(content);
  } catch (error) {
    if (error?.code === "ENOENT") {
      sendJson(response, 404, { error: "Not found" });
      return;
    }
    sendJson(response, 500, { error: "Unable to read local web asset" });
  }
}

const runtime = await createLocalServer({
  host: LOCAL_HOST,
  port: PORT,
  dataFile: DATA_FILE,
  fallback: serveStatic,
});
const { server } = runtime;

server.on("error", (error) => {
  if (error?.code === "EADDRINUSE") {
    console.error(`Local web port ${PORT} is already in use. Set ASSET_LEDGER_PORT to another local port.`);
  } else {
    console.error("Local web server error:", error);
  }
  process.exitCode = 1;
});

server.listen(PORT, LOCAL_HOST, () => {
  console.log(`Asset Ledger local web slice: http://${LOCAL_HOST}:${PORT}`);
  console.log(`Local-only mode: server persistence at ${DATA_FILE}; no cloud server or production auth is configured.`);
});

function closeServer(signal) {
  console.log(`Received ${signal}; closing local web server.`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => closeServer("SIGINT"));
process.on("SIGTERM", () => closeServer("SIGTERM"));
