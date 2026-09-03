import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { deflateRawSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve, sep } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = join(root, "dist");
const nappDirectory = join(root, ".napp");

const crcTable = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  return value >>> 0;
});

function crc32(buffer) {
  let value = 0xffffffff;
  for (const byte of buffer) value = crcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function packagePath(value) {
  if (typeof value !== "string" || !value.trim() || value.includes("\\") || value.startsWith("/") || /^[A-Za-z]:/.test(value)) {
    throw new Error(`非法包内路径：${value}`);
  }
  const segments = value.split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    throw new Error(`包内路径包含非法片段：${value}`);
  }
  return value;
}

function toPackagePath(absolutePath) {
  const value = relative(root, absolutePath).split(sep).join("/");
  return packagePath(value);
}

async function readJson(relativePath) {
  const absolutePath = join(root, relativePath);
  if (!existsSync(absolutePath)) throw new Error(`缺少文件：${relativePath}`);
  return JSON.parse(await readFile(absolutePath, "utf8"));
}

async function collectFiles(relativeDirectory) {
  const absoluteDirectory = join(root, relativeDirectory);
  const entries = await readdir(absoluteDirectory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = join(absoluteDirectory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`包内禁止使用符号链接：${absolutePath}`);
    if (entry.isDirectory()) {
      files.push(...await collectFiles(toPackagePath(absolutePath)));
    } else if (entry.isFile()) {
      files.push(toPackagePath(absolutePath));
    } else {
      throw new Error(`无法打包的文件类型：${absolutePath}`);
    }
  }

  return files;
}

function makeZip(entries) {
  if (entries.length > 0xffff) throw new Error("ZIP 条目数超过 65535");

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const name = Buffer.from(entry.name, "utf8");
    const compressed = deflateRawSync(entry.data, { level: 9 });
    const method = compressed.length < entry.data.length ? 8 : 0;
    const payload = method === 8 ? compressed : entry.data;
    const checksum = crc32(entry.data);
    const localHeader = Buffer.alloc(30 + name.length);

    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(33, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(entry.data.length, 22);
    localHeader.writeUInt16LE(name.length, 26);
    localHeader.writeUInt16LE(0, 28);
    name.copy(localHeader, 30);

    const centralHeader = Buffer.alloc(46 + name.length);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(33, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(entry.data.length, 24);
    centralHeader.writeUInt16LE(name.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    name.copy(centralHeader, 46);

    localParts.push(localHeader, payload);
    centralParts.push(centralHeader);
    offset += localHeader.length + payload.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(entries.length, 8);
  endRecord.writeUInt16LE(entries.length, 10);
  endRecord.writeUInt32LE(centralDirectory.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirectory, endRecord]);
}

const manifest = await readJson("manifest.json");
const marketplace = await readJson("marketplace.json");

if (manifest.schemaVersion !== 2) throw new Error("manifest.json.schemaVersion 必须为 2");
if (manifest.id !== marketplace.slug) throw new Error("manifest.id 与 marketplace.slug 不一致");
if (manifest.version !== marketplace.version) throw new Error("manifest.version 与 marketplace.version 不一致");
if (!Array.isArray(manifest.components) || manifest.components.length === 0) throw new Error("manifest.components 不能为空");

const runtimeFiles = new Set(["manifest.json", "marketplace.json"]);
if (manifest.icon) runtimeFiles.add(packagePath(manifest.icon));

for (const component of manifest.components) {
  const componentPath = packagePath(component.path);
  const componentFiles = await collectFiles(componentPath);
  for (const file of componentFiles) runtimeFiles.add(file);
}

const bundle = {
  bundleFormatVersion: 1,
  distributionMode: "bundle",
  appId: manifest.id,
  name: manifest.name,
  version: manifest.version,
  entryManifest: "manifest.json",
  checksumsFile: ".napp/checksums.json",
};

await mkdir(nappDirectory, { recursive: true });
await writeFile(join(nappDirectory, "bundle.json"), `${JSON.stringify(bundle, null, 2)}\n`, "utf8");

const checksumFiles = [...runtimeFiles, ".napp/bundle.json"].sort();
const checksums = {
  algorithm: "sha256",
  files: Object.fromEntries(
    await Promise.all(checksumFiles.map(async (file) => [file, sha256(await readFile(join(root, file)))])),
  ),
};

await writeFile(join(nappDirectory, "checksums.json"), `${JSON.stringify(checksums, null, 2)}\n`, "utf8");

const packageFiles = [...checksumFiles, ".napp/checksums.json"].sort();
const zipEntries = await Promise.all(packageFiles.map(async (file) => ({
  name: file,
  data: await readFile(join(root, file)),
})));
const archive = makeZip(zipEntries);
const outputPath = join(outputDirectory, `${manifest.id}-${manifest.version}.yapp`);
const temporaryOutputPath = `${outputPath}.tmp`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(temporaryOutputPath, archive);
await rename(temporaryOutputPath, outputPath);

console.log(`已生成：${outputPath}`);
console.log(`包大小：${archive.length} bytes`);
console.log(`包 SHA-256：${sha256(archive)}`);
