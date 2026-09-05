import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requiredFiles = [
  "web/index.html",
  "web/styles.css",
  "web/app.js",
  "web/server.mjs",
  "web/local-api.mjs",
  "web/domain/assets.mjs",
  "web/storage/json-asset-repository.mjs",
];

for (const relativePath of requiredFiles) {
  await access(resolve(projectRoot, relativePath));
}

const html = await readFile(resolve(projectRoot, "web/index.html"), "utf8");
const app = await readFile(resolve(projectRoot, "web/app.js"), "utf8");
const api = await readFile(resolve(projectRoot, "web/local-api.mjs"), "utf8");

const requiredHtmlMarkers = [
  'data-view="overview"',
  'data-view="assets"',
  "data-asset-form",
  "data-asset-rows",
  "data-role-select",
];
for (const marker of requiredHtmlMarkers) {
  if (!html.includes(marker)) throw new Error(`Web HTML 缺少必要标记：${marker}`);
}

const requiredAppMarkers = [
  "localStorage",
  "不等于正式认证",
  "不涉及历史数据迁移",
  "createAssetRow",
];
for (const marker of requiredAppMarkers) {
  if (!app.includes(marker)) throw new Error(`Web 客户端缺少必要行为：${marker}`);
}

if (!api.includes('export const LOCAL_HOST = "127.0.0.1"')) {
  throw new Error("本地 Web 服务必须默认绑定 127.0.0.1");
}
if (!api.includes("/api/health")) {
  throw new Error("本地 Web 服务缺少健康检查入口");
}

console.log("校验通过：独立 Web 本地切片文件和关键边界有效");
