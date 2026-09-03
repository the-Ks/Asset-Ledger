import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const root = process.cwd();
const errors = [];
const warnings = [];
const releaseMode = process.argv.includes("--release");

function reportError(message) {
  errors.push(message);
}

function reportWarning(message) {
  warnings.push(message);
}

function readJson(relativePath, maxBytes = 1024 * 1024) {
  const absolutePath = join(root, relativePath);
  if (!existsSync(absolutePath)) {
    reportError(`缺少文件：${relativePath}`);
    return null;
  }
  const size = statSync(absolutePath).size;
  if (size > maxBytes) reportError(`${relativePath} 超过 1 MiB 清单限制`);
  try {
    const value = JSON.parse(readFileSync(absolutePath, "utf8"));
    if (!value || typeof value !== "object" || Array.isArray(value)) reportError(`${relativePath} 必须是 JSON 对象`);
    return value;
  } catch (error) {
    reportError(`${relativePath} 不是合法 JSON：${error.message}`);
    return null;
  }
}

function safeRelativePath(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    reportError(`${label} 必须是非空相对路径`);
    return false;
  }
  if (value.includes("\\") || value.startsWith("/") || /^[A-Za-z]:/.test(value)) {
    reportError(`${label} 不能使用绝对路径或 Windows 盘符路径：${value}`);
    return false;
  }
  const segments = value.split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    reportError(`${label} 包含空路径段或路径穿越片段：${value}`);
    return false;
  }
  return true;
}

function idIsValid(value) {
  return typeof value === "string" && /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/.test(value) && value.length <= 150;
}

function versionIsValid(value) {
  return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9._+-]{0,63}$/.test(value);
}

function fileExists(relativePath) {
  const absolutePath = join(root, relativePath);
  return existsSync(absolutePath) && statSync(absolutePath).isFile();
}

function sha256(relativePath) {
  return createHash("sha256").update(readFileSync(join(root, relativePath))).digest("hex");
}

const manifest = readJson("manifest.json");
const marketplace = readJson("marketplace.json");

if (manifest) {
  if (manifest.schemaVersion !== 2) reportError("manifest.json.schemaVersion 必须为数字 2");
  if (!idIsValid(manifest.id)) reportError("manifest.json.id 不是合法的小写扩展 ID");
  if (!versionIsValid(manifest.version)) reportError("manifest.json.version 不是合法版本号");
  if (!manifest.name || typeof manifest.name !== "string") reportError("manifest.json.name 不能为空");
  if (!manifest.presentation?.primaryPanel || typeof manifest.presentation.primaryPanel !== "string") reportError("manifest.json.presentation.primaryPanel 必须存在");
  if (manifest.runtime?.profile !== "panel-only") reportError("当前包是纯 Panel App，runtime.profile 必须为 panel-only");
  if (manifest.distribution?.mode !== "universal") reportError("当前通用包的 distribution.mode 必须为 universal");
  if (manifest.storage?.scope !== "global" || !Number.isInteger(manifest.storage?.schemaVersion) || manifest.storage.schemaVersion < 1) reportError("manifest.json.storage 必须声明 global 和正整数 schemaVersion");
  if (typeof manifest.permissions?.capabilities?.hostBridge !== "boolean") reportError("manifest.json.permissions.capabilities.hostBridge 必须是布尔值");
  if (!Array.isArray(manifest.components) || manifest.components.length === 0) {
    reportError("manifest.json.components 必须是非空数组");
  } else {
    for (const component of manifest.components) {
      if (component?.kind !== "panel") reportError("当前实现只支持 kind=panel 的组件");
      if (!safeRelativePath(component?.path, "组件 path")) continue;
      const componentPath = component.path;
      if (!componentPath.endsWith(".panel")) reportError(`Panel 目录必须以 .panel 结尾：${componentPath}`);
      const componentManifestPath = `${componentPath}/panel-app.json`;
      const componentManifest = readJson(componentManifestPath);
      if (componentManifest) {
        const expectedId = componentPath.split("/").at(-1).replace(/\.panel$/, "");
        if (componentManifest.id !== expectedId) reportError(`Panel ID 必须与目录名一致：期望 ${expectedId}`);
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(componentManifest.id || "")) reportError("Panel ID 必须是小写 kebab-case");
        if (!safeRelativePath(componentManifest.entry, "Panel entry")) continue;
        if (!fileExists(`${componentPath}/${componentManifest.entry}`)) reportError(`Panel 入口文件不存在：${componentPath}/${componentManifest.entry}`);
      }
    }
  }
  if (manifest.icon) {
    if (safeRelativePath(manifest.icon, "manifest.icon") && !fileExists(manifest.icon)) reportError(`manifest.icon 指向的文件不存在：${manifest.icon}`);
  }
}

if (marketplace) {
  if (!idIsValid(marketplace.slug)) reportError("marketplace.json.slug 不是合法扩展 ID");
  if (!versionIsValid(marketplace.version || manifest?.version)) reportError("marketplace.json.version 或 manifest.version 不是合法版本号");
  if (!marketplace.name || typeof marketplace.name !== "string") reportError("marketplace.json.name 不能为空");
  if (marketplace.tags && (!Array.isArray(marketplace.tags) || marketplace.tags.length > 30 || marketplace.tags.some((tag) => typeof tag !== "string" || tag.length > 50))) reportError("marketplace.json.tags 必须是不超过 30 项的短字符串数组");
  if (manifest?.id && marketplace.slug !== manifest.id) reportError("marketplace.json.slug 必须与 manifest.json.id 一致");
  if (manifest?.version && marketplace.version && marketplace.version !== manifest.version) reportError("marketplace.json.version 与 manifest.json.version 不一致");
}

if (existsSync(join(root, "SKILL.md"))) reportError("App 包根目录不能同时放置 SKILL.md，以免被识别成 Skill");
if (existsSync(join(root, "nextclaw.extension.json"))) reportError("App 包根目录不能同时放置 nextclaw.extension.json，以免被识别成 Connector");

const bundlePath = join(root, ".napp", "bundle.json");
const checksumsPath = join(root, ".napp", "checksums.json");
if (!existsSync(bundlePath) || !existsSync(checksumsPath)) {
  if (releaseMode) reportError("发布模式要求由 napp 生成 .napp/bundle.json 和 .napp/checksums.json");
  else reportWarning("尚未生成 .napp bundle 元数据；发布前请使用 napp validate-publish 和 napp pack");
} else {
  const bundle = readJson(".napp/bundle.json");
  const checksums = readJson(".napp/checksums.json");

  if (bundle) {
    if (bundle.bundleFormatVersion !== 1) reportError(".napp/bundle.json.bundleFormatVersion 必须为 1");
    if (bundle.distributionMode !== "bundle") reportError(".napp/bundle.json.distributionMode 必须为 bundle");
    if (manifest?.id && bundle.appId !== manifest.id) reportError(".napp/bundle.json.appId 与 manifest.json.id 不一致");
    if (manifest?.name && bundle.name !== manifest.name) reportError(".napp/bundle.json.name 与 manifest.json.name 不一致");
    if (manifest?.version && bundle.version !== manifest.version) reportError(".napp/bundle.json.version 与 manifest.json.version 不一致");
    if (bundle.entryManifest !== "manifest.json") reportError(".napp/bundle.json.entryManifest 必须为 manifest.json");
    if (bundle.checksumsFile !== ".napp/checksums.json") reportError(".napp/bundle.json.checksumsFile 必须为 .napp/checksums.json");
  }

  if (checksums) {
    if (checksums.algorithm !== "sha256") reportError(".napp/checksums.json.algorithm 必须为 sha256");
    if (!checksums.files || typeof checksums.files !== "object" || Array.isArray(checksums.files)) {
      reportError(".napp/checksums.json.files 必须是对象");
    } else {
      const checksumEntries = Object.entries(checksums.files);
      if (!checksumEntries.some(([file]) => file === ".napp/bundle.json")) reportError("checksums.files 必须包含 .napp/bundle.json");
      if (checksumEntries.some(([file]) => file === ".napp/checksums.json")) reportError("checksums.files 不应包含 .napp/checksums.json");

      for (const [file, expectedHash] of checksumEntries) {
        if (!safeRelativePath(file, "checksums.files path")) continue;
        if (!/^[a-f0-9]{64}$/.test(expectedHash)) {
          reportError(`checksums.files.${file} 不是小写 SHA-256`);
          continue;
        }
        if (!fileExists(file)) {
          reportError(`checksums.files 指向的文件不存在：${file}`);
          continue;
        }
        if (sha256(file) !== expectedHash) reportError(`checksums.files 校验失败：${file}`);
      }
    }
  }
}

for (const warning of warnings) console.log(`WARN  ${warning}`);
for (const error of errors) console.error(`ERROR ${error}`);

if (errors.length) {
  console.error(`校验失败：${errors.length} 个错误`);
  process.exitCode = 1;
} else {
  console.log(`校验通过：Mini App 源目录结构有效${releaseMode ? "（发布模式）" : "（源目录模式）"}`);
}
