const DB_NAME = "asset-ledger-local";
const DB_VERSION = 1;
const ASSET_FALLBACK_KEY = "asset-ledger-assets-v1";
const ONLINE_FALLBACK_KEY = "asset-ledger-online-v1";
const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024;
const AI_CONTRACT_VERSION = "asset-ledger.ai.extract-fields.v1";
const FILE_LIBRARY_CONTRACT_VERSION = "asset-ledger.file-library.upload.v1";
const AI_FIELD_KEYS = ["name", "category", "purchaseDate", "exitDate", "status", "value", "location", "custodian", "notes"];

const STATUS_LABELS = {
  active: "使用中",
  worn: "已损耗",
  maintenance: "维修中",
};

const STATUS_CLASSES = {
  active: "",
  worn: "is-worn",
  maintenance: "is-maintenance",
};

const LOG_LABELS = {
  create: "创建记录",
  update: "更新信息",
  maintenance: "维修保养",
  usage: "使用记录",
  purchase: "购入记录",
  exit: "退出记录",
  other: "其他日志",
};

const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="6" height="6" rx="1.2"/><rect x="15" y="3" width="6" height="6" rx="1.2"/><rect x="3" y="15" width="6" height="6" rx="1.2"/><rect x="15" y="15" width="6" height="6" rx="1.2"/>',
  box: '<path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/>',
  book: '<path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12H7a2 2 0 0 1-2-2V4.5Z"/><path d="M7 19a2 2 0 0 1 2-2h10M9 8h6M9 12h6"/>',
  files: '<path d="M8 4h8l3 3v13H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M16 4v4h4M4 8H3a1 1 0 0 0-1 1v10a2 2 0 0 0 2 2h10M10 12h5M10 16h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M5 19 19 5M9 5h10v10"/>',
  settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1A1.8 1.8 0 0 0 4.3 12H4a1.8 1.8 0 0 1 0-3.6h.3a1.8 1.8 0 0 0 1.3-3.1l-.1-.1A1.8 1.8 0 0 1 8 2.7l.1.1a1.8 1.8 0 0 0 3.1-1.3v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.5 4.5"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-13.7-4.9L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 13.7 4.9l2.3-2.4M20 20v-4.5h-4.5"/>',
  mapPin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  shield: '<path d="M12 3 19 6v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
  spark: '<path d="m12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3ZM19 16l.6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L4 17a2.1 2.1 0 0 0 3 3l5.5-5.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.2-.7-.7-2.2 2.3-2.5Z"/>',
  log: '<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 12h6M9 16h6"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 4.5-4.5 3.5 3 2.5-2.5L20 18"/>',
  link: '<path d="M10 13.5 8.5 15a3.5 3.5 0 0 1-5-5l2-2a3.5 3.5 0 0 1 5-.1M14 10.5 15.5 9a3.5 3.5 0 0 1 5 5l-2 2a3.5 3.5 0 0 1-5 .1M8.5 15.5l7-7"/>',
  chevron: '<path d="m8 10 4 4 4-4"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  layers: '<path d="m12 3 8 4-8 4-8-4 8-4ZM4 12l8 4 8-4M4 17l8 4 8-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.1"/>',
};

const DEFAULT_ONLINE = [
  {
    id: "knowledge",
    type: "knowledge",
    label: "知识库",
    description: "知识文档、流程与团队沉淀",
    count: 0,
    categories: [],
    connected: false,
    entryUrl: "",
    provider: "",
  },
  {
    id: "files",
    type: "files",
    label: "文件库",
    description: "发票、保修卡与说明书等文件",
    count: 0,
    categories: [],
    connected: false,
    entryUrl: "",
    provider: "",
  },
];

const state = {
  view: "overview",
  assets: [],
  online: cloneOnline(DEFAULT_ONLINE),
  search: "",
  filterStatus: "all",
};

let repository;
let revealObserver;
let activeDraft;

function cloneOnline(items) {
  return items.map((item) => ({
    ...item,
    categories: Array.isArray(item.categories) ? item.categories.map((category) => ({ ...category })) : [],
  }));
}

function icon(name, size = 16, className = "") {
  const path = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg class="icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function uid(prefix) {
  const uuid = window.crypto?.randomUUID?.();
  return `${prefix}-${uuid || `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
}

function nowIso() {
  return new Date().toISOString();
}

function formatDate(value) {
  if (!value) return "未填写";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "未填写";
  return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "short", day: "numeric" }).format(date);
}

function formatDateTime(value) {
  if (!value) return "未记录";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "未记录";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatMoney(value) {
  if (value === null || value === undefined || value === "" || Number.isNaN(Number(value))) return "¥ 0";
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 2,
  }).format(Number(value));
}

function formatBytes(value) {
  const bytes = Number(value) || 0;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function attachmentUploadLabel(attachment) {
  const status = attachment?.uploadStatus || "local";
  if (status === "uploaded") return "已同步线上文件库";
  if (status === "uploading") return "正在同步";
  if (status === "failed") return "同步失败 · 已保留本地";
  return "本地附件";
}

function validExternalUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function normalizeExternalUpload(response, attachment) {
  const source = response?.external && typeof response.external === "object" ? response.external : response;
  const url = validExternalUrl(source?.url || source?.downloadUrl || source?.webUrl || "");
  if (!url) throw new Error("文件库没有返回可打开的文件链接");
  return {
    provider: String(source?.provider || source?.source || "").slice(0, 80),
    fileId: String(source?.fileId || source?.id || "").slice(0, 200),
    url,
    name: String(source?.name || attachment.name).slice(0, 160),
    size: Number(source?.size) || attachment.size,
    mimeType: String(source?.mimeType || source?.type || attachment.type).slice(0, 120),
  };
}

function statusBadge(status) {
  const safeStatus = STATUS_LABELS[status] ? status : "active";
  return `<span class="asset-status ${STATUS_CLASSES[safeStatus]}">${STATUS_LABELS[safeStatus]}</span>`;
}

function statusDot(connected) {
  return `<span class="status-dot ${connected ? "is-ready" : ""}"></span>`;
}

function getHostBridge() {
  return window.assetLedgerHost || window.yostoneAssetLedger || null;
}

function getAiProvider() {
  const bridge = getHostBridge();
  const provider = bridge?.ai?.extractAssetFields;
  return typeof provider === "function" ? provider.bind(bridge.ai) : null;
}

function getFileLibraryUploader() {
  const bridge = getHostBridge();
  const uploader = bridge?.fileLibrary?.upload;
  return typeof uploader === "function" ? uploader.bind(bridge.fileLibrary) : null;
}

function getCurrentOperator() {
  const bridge = getHostBridge();
  try {
    const user = bridge?.getCurrentUser?.();
    if (user && typeof user === "object" && user.name) return String(user.name).slice(0, 80);
  } catch {
    // The local fallback is intentional when the host does not expose identity.
  }
  return "本地用户";
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("本地存储请求失败"));
  });
}

class LocalRepository {
  constructor() {
    this.dbPromise = null;
    this.hasIndexedDb = "indexedDB" in window;
  }

  open() {
    if (!this.hasIndexedDb) return Promise.resolve(null);
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("assets")) db.createObjectStore("assets", { keyPath: "id" });
        if (!db.objectStoreNames.contains("attachments")) db.createObjectStore("attachments", { keyPath: "id" });
        if (!db.objectStoreNames.contains("settings")) db.createObjectStore("settings", { keyPath: "key" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("无法打开本地存储"));
    });
    return this.dbPromise;
  }

  async listAssets() {
    const db = await this.open();
    if (!db) return this.readFallbackAssets();
    const transaction = db.transaction("assets", "readonly");
    return (await requestToPromise(transaction.objectStore("assets").getAll())) || [];
  }

  async putAsset(asset) {
    const db = await this.open();
    if (!db) {
      const assets = this.readFallbackAssets().filter((item) => item.id !== asset.id);
      assets.push(asset);
      window.localStorage.setItem(ASSET_FALLBACK_KEY, JSON.stringify(assets));
      return;
    }
    const transaction = db.transaction("assets", "readwrite");
    await requestToPromise(transaction.objectStore("assets").put(asset));
  }

  async putAttachment(attachment) {
    const db = await this.open();
    if (!db) throw new Error("当前环境不支持附件持久化，请在支持本地存储的宿主中打开。");
    const transaction = db.transaction("attachments", "readwrite");
    await requestToPromise(transaction.objectStore("attachments").put(attachment));
  }

  async getAttachment(id) {
    const db = await this.open();
    if (!db) return null;
    const transaction = db.transaction("attachments", "readonly");
    return requestToPromise(transaction.objectStore("attachments").get(id));
  }

  async getSetting(key) {
    const db = await this.open();
    if (!db) {
      const raw = window.localStorage.getItem(ONLINE_FALLBACK_KEY);
      if (!raw || key !== "online") return null;
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }
    const transaction = db.transaction("settings", "readonly");
    const result = await requestToPromise(transaction.objectStore("settings").get(key));
    return result?.value ?? null;
  }

  async putSetting(key, value) {
    const db = await this.open();
    if (!db) {
      if (key === "online") window.localStorage.setItem(ONLINE_FALLBACK_KEY, JSON.stringify(value));
      return;
    }
    const transaction = db.transaction("settings", "readwrite");
    await requestToPromise(transaction.objectStore("settings").put({ key, value }));
  }

  readFallbackAssets() {
    try {
      const raw = window.localStorage.getItem(ASSET_FALLBACK_KEY);
      const assets = raw ? JSON.parse(raw) : [];
      return Array.isArray(assets) ? assets : [];
    } catch {
      return [];
    }
  }
}

function mergeStoredOnline(stored) {
  if (!Array.isArray(stored)) return cloneOnline(DEFAULT_ONLINE);
  return DEFAULT_ONLINE.map((base) => {
    const incoming = stored.find((item) => item?.id === base.id);
    if (!incoming) return { ...base };
    const categories = Array.isArray(incoming.categories)
      ? incoming.categories
          .map((category) => ({
            name: String(category?.name || "未分类").slice(0, 80),
            count: Math.max(0, Number(category?.count) || 0),
            url: validExternalUrl(category?.url || ""),
          }))
          .slice(0, 30)
      : [];
    return {
      ...base,
      entryUrl: validExternalUrl(incoming.entryUrl) || "",
      provider: typeof incoming.provider === "string" ? incoming.provider.slice(0, 80) : "",
      count: Number.isFinite(Number(incoming.count)) ? Math.max(0, Number(incoming.count)) : 0,
      connected: incoming.connected === true,
      categories,
    };
  });
}

function normalizeOnlinePayload(payload) {
  const items = Array.isArray(payload) ? payload : payload?.libraries || payload?.sources || [];
  if (!Array.isArray(items)) return cloneOnline(DEFAULT_ONLINE);
  return DEFAULT_ONLINE.map((base) => {
    const incoming = items.find((item) => {
      const type = String(item?.type || item?.kind || item?.id || "").toLowerCase();
      return base.id === "knowledge"
        ? type.includes("knowledge") || type.includes("wiki") || type.includes("知识")
        : type.includes("file") || type.includes("drive") || type.includes("文件");
    });
    if (!incoming) return { ...base };
    const categories = Array.isArray(incoming.categories)
      ? incoming.categories
          .map((category) => ({
            name: String(category?.name || category?.label || "未分类").slice(0, 80),
            count: Math.max(0, Number(category?.count) || 0),
            url: validExternalUrl(category?.url || category?.entryUrl || ""),
          }))
          .slice(0, 30)
      : [];
    return {
      ...base,
      label: String(incoming.name || incoming.label || base.label).slice(0, 80),
      description: String(incoming.description || base.description).slice(0, 160),
      provider: String(incoming.provider || incoming.source || "").slice(0, 80),
      count: Math.max(0, Number(incoming.count || incoming.total) || 0),
      categories,
      connected: incoming.connected !== false,
      entryUrl: validExternalUrl(incoming.entryUrl || incoming.url || ""),
    };
  });
}

async function refreshOnline({ silent = false } = {}) {
  const bridge = getHostBridge();
  if (typeof bridge?.getOnlineLibraries !== "function") {
    if (!silent) showToast("线上连接尚未配置，请先在宿主中接入知识库/文件库。", "error");
    return false;
  }
  try {
    const payload = await bridge.getOnlineLibraries();
    const nextOnline = normalizeOnlinePayload(payload);
    state.online = nextOnline;
    await repository.putSetting("online", nextOnline);
    if (!silent) {
      render();
      showToast("线上资产已刷新");
    }
    return true;
  } catch (error) {
    if (!silent) showToast(`线上资产刷新失败：${error.message || "宿主连接异常"}`, "error");
    return false;
  }
}

function getAssetStats() {
  const total = state.assets.length;
  const active = state.assets.filter((asset) => asset.status === "active").length;
  const maintenance = state.assets.filter((asset) => asset.status === "maintenance").length;
  const worn = state.assets.filter((asset) => asset.status === "worn").length;
  const value = state.assets.reduce((sum, asset) => sum + (Number(asset.value) || 0), 0);
  return { total, active, maintenance, worn, value };
}

function getRecentLogs(limit = 5) {
  return state.assets
    .flatMap((asset) => (Array.isArray(asset.logs) ? asset.logs : []).map((log) => ({ ...log, assetName: asset.name, assetId: asset.id })))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

function onlineTotal() {
  return state.online.reduce((sum, source) => sum + (Number(source.count) || 0), 0);
}

function renderSidebar() {
  const active = state.online.some((source) => source.connected);
  const items = [
    ["overview", "总览", "grid"],
    ["offline", "线下资产", "box"],
    ["online", "线上资产", "layers"],
  ];
  return `
    <div class="sidebar-bezel">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">${icon("layers", 19)}</div>
          <div class="brand-copy">
            <span class="brand-name">资产台账</span>
            <span class="brand-subtitle">Asset Ledger</span>
          </div>
        </div>
        <div class="nav-group">
          <div class="nav-label">Workspace</div>
          ${items
            .map(
              ([view, label, iconName]) => `
                <button class="nav-item ${state.view === view ? "is-active" : ""}" type="button" data-view="${view}">
                  <span class="nav-icon">${icon(iconName, 17)}</span>
                  <span>${label}</span>
                </button>`,
            )
            .join("")}
        </div>
        <div class="sidebar-spacer"></div>
        <div class="sidebar-footnote">
          <div class="footnote-line"><span>数据模式</span><span>本地存储</span></div>
          <div class="footnote-line"><span>线上连接</span><span>${statusDot(active)}${active ? "已接入" : "待配置"}</span></div>
          <div class="footnote-line"><span>版本</span><span>0.1.0</span></div>
        </div>
      </aside>
    </div>`;
}

function renderTopbar() {
  const titles = { overview: "总览", offline: "线下资产", online: "线上资产" };
  return `
    <header class="topbar">
      <div class="crumbs"><span>资产工作台</span><span>/</span><strong>${titles[state.view]}</strong></div>
      <div class="topbar-actions">
        <span class="mini-pill">${icon("shield", 13)} 本地数据</span>
        <span class="avatar" aria-label="当前用户">AL</span>
      </div>
    </header>`;
}

function renderMetric(label, value, caption, iconName, tone, delay) {
  return `
    <div class="bezel reveal ${delay}">
      <section class="card-core metric-card ${tone}">
        <div class="metric-topline">
          <span class="metric-label">${label}</span>
          <span class="metric-symbol">${icon(iconName, 15)}</span>
        </div>
        <div class="metric-value">${value}</div>
        <div class="metric-caption">${caption}</div>
      </section>
    </div>`;
}

function renderSourceMini(source, delay = "") {
  const categories = source.categories.slice(0, 3);
  const categoryMarkup = categories.length
    ? `<div class="source-categories">${categories.map((category) => `<span class="category-chip">${escapeHtml(category.name)} · ${category.count}</span>`).join("")}</div>`
    : `<span class="category-chip">${source.connected ? "暂无分类" : "等待接入"}</span>`;
  return `
    <div class="bezel reveal ${delay}">
      <section class="card-core source-card">
        <div class="source-topline">
          <div class="source-icon">${icon(source.type === "knowledge" ? "book" : "files", 18)}</div>
          <span class="source-status ${source.connected ? "is-connected" : ""}">${source.connected ? "已连接" : "待连接"}</span>
        </div>
        <div class="source-count-row">
          <div><div class="source-count">${source.count}</div><div class="source-count-label">${escapeHtml(source.label)}条目</div></div>
          ${categoryMarkup}
        </div>
      </section>
    </div>`;
}

function renderActivity() {
  const logs = getRecentLogs(5);
  if (!logs.length) {
    return `<div class="empty-state"><div><strong>还没有资产日志</strong><p>新增第一件实物资产后，购入、维修和使用轨迹会在这里留下时间线。</p></div></div>`;
  }
  return `<div class="activity-list">${logs
    .map(
      (log) => `
        <div class="activity-row">
          <span class="activity-mark">${icon(log.type === "maintenance" ? "wrench" : "log", 14)}</span>
          <div><div class="activity-title">${escapeHtml(log.assetName)} · ${escapeHtml(LOG_LABELS[log.type] || "资产日志")}</div><div class="activity-meta">${escapeHtml(log.content)}</div></div>
          <span class="activity-time">${formatDateTime(log.createdAt)}</span>
        </div>`,
    )
    .join("")}</div>`;
}

function renderOverview() {
  const stats = getAssetStats();
  const total = stats.total || 1;
  const activeDeg = (stats.active / total) * 360;
  const maintenanceDeg = activeDeg + (stats.maintenance / total) * 360;
  const donutStyle = `background: conic-gradient(var(--forest) 0deg ${activeDeg}deg, var(--ochre) ${activeDeg}deg ${maintenanceDeg}deg, var(--rose) ${maintenanceDeg}deg 360deg);`;
  const latest = getRecentLogs(1)[0];
  return `
    <section class="page-heading reveal">
      <div>
        <span class="eyebrow">${icon("spark", 12)} Asset intelligence</span>
        <h1>让每一件资产，<br />都有归处。</h1>
        <p>线下实物可追溯，线上资料可直达。把购入、使用、维修和退出信息，收进一张轻盈而可靠的台账。</p>
      </div>
      <div class="heading-actions">
        <button class="primary-button" type="button" data-action="add-asset">新增实物资产 <span class="button-icon">${icon("arrowUpRight", 14)}</span></button>
      </div>
    </section>

    <section class="metric-grid">
      ${renderMetric("线下资产总数", stats.total, "件实物正在台账中", "box", "is-forest", "delay-1")}
      ${renderMetric("使用中", stats.active, "件资产保持活跃", "check", "is-mint", "delay-2")}
      ${renderMetric("维修中", stats.maintenance, "件资产需要关注", "wrench", "is-sand", "delay-3")}
      ${renderMetric("资产总价值", formatMoney(stats.value), latest ? `最近更新 ${formatDateTime(latest.createdAt)}` : "等待第一笔购入记录", "layers", "is-rose", "delay-1")}
    </section>

    <section class="overview-grid">
      <div class="overview-column">
        <div class="bezel reveal delay-2">
          <section class="card-core feature-card">
            <div class="section-topline"><div><h2 class="section-title">线下资产状态</h2><p class="section-description">实时掌握每件实物的当前状态</p></div><a class="section-link" href="#offline" data-view="offline">查看全部 ${icon("arrow", 14)}</a></div>
            <div class="status-layout">
              <div class="donut" style="${donutStyle}"><div class="donut-content"><span class="donut-value">${stats.total}</span><span class="donut-label">总件数</span></div></div>
              <div class="legend">
                <div class="legend-row"><span class="legend-swatch"></span><span>使用中</span><strong>${stats.active}</strong></div>
                <div class="legend-row"><span class="legend-swatch is-sand"></span><span>维修中</span><strong>${stats.maintenance}</strong></div>
                <div class="legend-row"><span class="legend-swatch is-rose"></span><span>已损耗</span><strong>${stats.worn}</strong></div>
                <div class="legend-row"><span class="legend-swatch" style="background:var(--paper-deep)"></span><span>价值记录</span><strong>${formatMoney(stats.value)}</strong></div>
              </div>
            </div>
          </section>
        </div>
        <div class="bezel reveal delay-3">
          <section class="card-core activity-card">
            <div class="section-topline"><div><h2 class="section-title">最近动态</h2><p class="section-description">所有重要动作都留在时间线上</p></div>${icon("clock", 17)}</div>
            ${renderActivity()}
          </section>
        </div>
      </div>
      <div class="overview-column">
        <div class="reveal"><span class="eyebrow">Online resources</span></div>
        ${renderSourceMini(state.online[0], "delay-1")}
        ${renderSourceMini(state.online[1], "delay-2")}
        <div class="bezel reveal delay-3">
          <section class="card-core source-card">
            <div class="source-topline"><div><h2 class="section-title">线上资产总览</h2><p class="section-description">来自已连接知识库与文件库</p></div><span class="source-icon">${icon("arrowUpRight", 16)}</span></div>
            <div class="source-count-row"><div><div class="source-count">${onlineTotal()}</div><div class="source-count-label">线上条目合计</div></div><a class="section-link" href="#online" data-view="online">管理连接 ${icon("arrow", 14)}</a></div>
          </section>
        </div>
      </div>
    </section>`;
}

function matchesSearch(asset) {
  const query = state.search.trim().toLowerCase();
  if (!query) return true;
  return [asset.name, asset.category, asset.location, asset.custodian, asset.notes]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query));
}

function renderAssetCard(asset, index) {
  return `
    <div class="bezel reveal ${index % 3 === 1 ? "delay-1" : index % 3 === 2 ? "delay-2" : ""}" data-action="view-asset" data-asset-id="${escapeHtml(asset.id)}" role="button" tabindex="0">
      <article class="card-core asset-card">
        <div class="asset-topline"><span class="asset-category">${escapeHtml(asset.category || "未分类")}</span>${statusBadge(asset.status)}</div>
        <h2 class="asset-name">${escapeHtml(asset.name)}</h2>
        <div class="asset-location">${icon("mapPin", 13)} ${escapeHtml(asset.location || "未设置存放位置")}</div>
        <div class="asset-bottomline"><div><div class="asset-value-label">物品价值</div><div class="asset-value">${formatMoney(asset.value)}</div></div><div class="asset-date">购入<br />${formatDate(asset.purchaseDate)}</div></div>
      </article>
    </div>`;
}

function renderOffline() {
  const filtered = state.assets
    .filter((asset) => state.filterStatus === "all" || asset.status === state.filterStatus)
    .filter(matchesSearch)
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
  const countLabel = state.search || state.filterStatus !== "all" ? `显示 ${filtered.length} / ${state.assets.length} 件` : `${state.assets.length} 件资产`;
  return `
    <section class="view-heading reveal">
      <div><span class="eyebrow">Physical assets</span><h1>线下资产</h1><p>实物名称、状态、价值和凭证统一记录；日志只增不减，维修保养有迹可循。</p></div>
      <div class="heading-actions"><button class="primary-button" type="button" data-action="add-asset">新增实物资产 <span class="button-icon">${icon("plus", 14)}</span></button></div>
    </section>
    <div class="toolbar reveal delay-1">
      <form class="search-form" id="asset-search-form"><span>${icon("search", 15)}</span><label class="sr-only" for="asset-search">搜索资产</label><input id="asset-search" name="search" value="${escapeHtml(state.search)}" placeholder="搜索名称、分类、位置或使用人" /><button type="submit" aria-label="搜索">${icon("arrow", 14)}</button></form>
      <label class="sr-only" for="asset-status-filter">筛选状态</label><select class="filter-select" id="asset-status-filter" data-filter-status><option value="all" ${state.filterStatus === "all" ? "selected" : ""}>全部状态</option><option value="active" ${state.filterStatus === "active" ? "selected" : ""}>使用中</option><option value="maintenance" ${state.filterStatus === "maintenance" ? "selected" : ""}>维修中</option><option value="worn" ${state.filterStatus === "worn" ? "selected" : ""}>已损耗</option></select>
      <span class="mini-pill">${icon("box", 13)} ${countLabel}</span>
    </div>
    ${filtered.length ? `<section class="asset-list">${filtered.map(renderAssetCard).join("")}</section>` : `<div class="bezel reveal delay-2"><div class="card-core empty-state"><div><strong>${state.assets.length ? "没有符合条件的资产" : "从第一件实物开始"}</strong><p>${state.assets.length ? "试试更换搜索词或状态筛选。" : "记录购入信息、凭证和后续维修日志，形成一条完整的资产轨迹。"}</p>${state.assets.length ? `<button class="secondary-button" type="button" data-action="clear-filter">清除筛选</button>` : `<button class="primary-button" type="button" data-action="add-asset">新增第一件资产 <span class="button-icon">${icon("plus", 14)}</span></button>`}</div></div></div>`}`;
}

function renderCategoryLinks(source) {
  if (!source.categories.length) return `<div class="empty-state"><div><strong>${source.connected ? "暂未返回分类" : "等待宿主连接"}</strong><p>${source.connected ? "该数据源暂时没有分类统计。" : "连接宿主后，这里会展示各分类数量。"}</p></div></div>`;
  return `<div class="category-list">${source.categories
    .map((category) => {
      const label = `${escapeHtml(category.name)}<strong>${category.count}</strong>`;
      return category.url
        ? `<a class="category-link" href="${escapeHtml(category.url)}" target="_blank" rel="noopener noreferrer">${label}${icon("arrowUpRight", 13)}</a>`
        : `<div class="category-link">${label}${icon("layers", 13)}</div>`;
    })
    .join("")}</div>`;
}

function renderOnlineCard(source, index) {
  const target = source.entryUrl
    ? `<a class="small-button is-primary" href="${escapeHtml(source.entryUrl)}" target="_blank" rel="noopener noreferrer">进入${escapeHtml(source.label)} ${icon("arrowUpRight", 13)}</a>`
    : `<button class="small-button" type="button" data-action="focus-online-config">配置入口 ${icon("arrow", 13)}</button>`;
  return `
    <div class="bezel reveal ${index ? "delay-1" : ""}">
      <section class="card-core online-card">
        <div class="source-topline"><div><div class="source-icon">${icon(source.type === "knowledge" ? "book" : "files", 19)}</div><h2 class="section-title" style="margin-top:13px">${escapeHtml(source.label)}</h2><p class="section-description">${escapeHtml(source.description)}</p></div><span class="source-status ${source.connected ? "is-connected" : ""}">${source.connected ? `${statusDot(true)}已连接` : "待连接"}</span></div>
        <div class="source-count-row"><div><div class="source-count">${source.count}</div><div class="source-count-label">${source.connected ? "可访问条目" : "待宿主返回数量"}</div></div>${target}</div>
        ${source.provider ? `<p class="connection-note">${icon("link", 13)} 数据源：${escapeHtml(source.provider)}</p>` : ""}
        ${renderCategoryLinks(source)}
      </section>
    </div>`;
}

function renderOnline() {
  const knowledge = state.online.find((source) => source.id === "knowledge") || DEFAULT_ONLINE[0];
  const files = state.online.find((source) => source.id === "files") || DEFAULT_ONLINE[1];
  return `
    <section class="view-heading reveal">
      <div><span class="eyebrow">Connected resources</span><h1>线上资产</h1><p>默认只展示数量与分类统计；点击入口后进入对应知识库或文件库，不复制外部数据。</p></div>
      <div class="heading-actions"><button class="secondary-button" type="button" data-action="refresh-online">${icon("refresh", 14)} 刷新连接</button></div>
    </section>
    <section class="online-grid">${renderOnlineCard(knowledge, 0)}${renderOnlineCard(files, 1)}</section>
    <div class="bezel reveal delay-2">
      <section class="card-core connection-card">
        <div class="section-topline"><div><h2 class="section-title">入口与连接</h2><p class="section-description">入口链接可以本地保存；数量和分类只能由宿主桥接同步，避免手工数据冒充实时结果。</p></div>${icon("settings", 18)}</div>
        <form id="online-config-form">
          <div class="connection-grid">
            <div class="connection-item"><label for="knowledge-entry-url">知识库入口链接</label><input id="knowledge-entry-url" name="knowledgeUrl" type="url" value="${escapeHtml(knowledge.entryUrl)}" placeholder="https://…" /></div>
            <div class="connection-item"><label for="files-entry-url">文件库入口链接</label><input id="files-entry-url" name="filesUrl" type="url" value="${escapeHtml(files.entryUrl)}" placeholder="https://…" /></div>
          </div>
          <p class="connection-note">${icon("info", 13)} 当前包不内置任何平台密钥。宿主可注入 <code>getOnlineLibraries()</code> 来提供可访问数量、分类和深链。</p>
          <div class="connection-actions"><span class="form-message" id="online-form-message"></span><button class="small-button is-primary" type="submit">保存入口链接 ${icon("check", 13)}</button></div>
        </form>
      </section>
    </div>`;
}

function renderApp() {
  const view = state.view === "offline" ? renderOffline() : state.view === "online" ? renderOnline() : renderOverview();
  const app = document.querySelector("#app");
  app.className = "";
  app.innerHTML = `<div class="app-frame">${renderSidebar()}<div class="main-area">${renderTopbar()}${view}</div></div>`;
  observeReveals();
}

function observeReveals() {
  revealObserver?.disconnect();
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -16px" },
  );
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

function render() {
  renderApp();
}

function showToast(message, tone = "success") {
  let region = document.querySelector(".toast-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${tone === "error" ? "is-error" : ""}`;
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 4200);
}

function closeModal() {
  const modal = document.querySelector(".modal-backdrop");
  if (!modal) return;
  if (activeDraft?.previewUrls) activeDraft.previewUrls.forEach((url) => URL.revokeObjectURL(url));
  activeDraft = null;
  modal.classList.add("is-closing");
  window.setTimeout(() => modal.remove(), 360);
}

function modalMarkup(content, wide = false) {
  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.innerHTML = `<div class="modal-shell ${wide ? "is-wide" : ""}"><div class="modal-core">${content}</div></div>`;
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.body.append(modal);
  return modal;
}

function valueOfAsset(asset, key, fallback = "") {
  const value = asset?.[key];
  return value === null || value === undefined ? fallback : value;
}

function renderExistingAttachments(asset) {
  const attachments = Array.isArray(asset?.attachments) ? asset.attachments : [];
  if (!attachments.length) return "";
  return `<div class="file-preview-list">${attachments
    .map(
      (attachment) => `<div class="file-preview"><span class="file-preview-icon">${icon(attachment.type?.startsWith("image/") ? "image" : "file", 16)}</span><div><div class="file-preview-name">${escapeHtml(attachment.name)}</div><div class="file-preview-type">${attachmentUploadLabel(attachment)} · ${formatBytes(attachment.size)}</div></div></div>`,
    )
    .join("")}</div>`;
}

function renderDraftPreviews() {
  const list = document.querySelector("#file-preview-list");
  if (!list || !activeDraft) return;
  activeDraft.previewUrls?.forEach((url) => URL.revokeObjectURL(url));
  activeDraft.previewUrls = [];
  if (!activeDraft.files.length) {
    list.innerHTML = "";
    return;
  }
  list.innerHTML = activeDraft.files
    .map((file) => {
      const isImage = file.type.startsWith("image/");
      const previewUrl = isImage ? URL.createObjectURL(file) : "";
      if (previewUrl) activeDraft.previewUrls.push(previewUrl);
      return `<div class="file-preview">${isImage ? `<img src="${previewUrl}" alt="" />` : `<span class="file-preview-icon">${icon("file", 16)}</span>`}<div><div class="file-preview-name">${escapeHtml(file.name)}</div><div class="file-preview-type">${isImage ? "图片" : "PDF / 文件"} · ${formatBytes(file.size)}</div></div></div>`;
    })
    .join("");
}

function openAssetModal(assetId = "") {
  closeModal();
  const asset = state.assets.find((item) => item.id === assetId);
  activeDraft = { editingId: asset?.id || "", files: [], previewUrls: [] };
  const editing = Boolean(asset);
  const content = `
    <div class="modal-header"><div><span class="eyebrow">${editing ? "Edit asset" : "New asset"}</span><h2>${editing ? "编辑实物资产" : "新增实物资产"}</h2><p>${editing ? "更新基础信息会留下新的更新日志。" : "先记录基础信息，再持续补充不可删除的物品日志。"}</p></div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button></div>
    <form id="asset-form">
      <div class="form-grid">
        <div class="field is-wide"><label for="asset-name">实物名称<span>*</span></label><input id="asset-name" name="name" required maxlength="120" value="${escapeHtml(valueOfAsset(asset, "name"))}" placeholder="例如：MacBook Pro 14" /></div>
        <div class="field"><label for="asset-category">资产分类</label><input id="asset-category" name="category" maxlength="60" value="${escapeHtml(valueOfAsset(asset, "category"))}" placeholder="例如：办公设备" /></div>
        <div class="field"><label for="asset-status">物品状态</label><select id="asset-status" name="status"><option value="active" ${valueOfAsset(asset, "status", "active") === "active" ? "selected" : ""}>使用中</option><option value="maintenance" ${valueOfAsset(asset, "status") === "maintenance" ? "selected" : ""}>维修中</option><option value="worn" ${valueOfAsset(asset, "status") === "worn" ? "selected" : ""}>已损耗</option></select></div>
        <div class="field"><label for="asset-purchase-date">购入时间</label><input id="asset-purchase-date" name="purchaseDate" type="date" value="${escapeHtml(valueOfAsset(asset, "purchaseDate"))}" /></div>
        <div class="field"><label for="asset-exit-date">退出时间</label><input id="asset-exit-date" name="exitDate" type="date" value="${escapeHtml(valueOfAsset(asset, "exitDate"))}" /></div>
        <div class="field"><label for="asset-value">物品价值（人民币）</label><input id="asset-value" name="value" type="number" min="0" step="0.01" value="${escapeHtml(valueOfAsset(asset, "value"))}" placeholder="0.00" /></div>
        <div class="field"><label for="asset-location">存放位置</label><input id="asset-location" name="location" maxlength="120" value="${escapeHtml(valueOfAsset(asset, "location"))}" placeholder="例如：A 区 · 3 层 · 03 号柜" /></div>
        <div class="field"><label for="asset-custodian">使用人 / 保管人</label><input id="asset-custodian" name="custodian" maxlength="80" value="${escapeHtml(valueOfAsset(asset, "custodian"))}" placeholder="例如：张三" /></div>
        <div class="field is-wide"><label for="asset-certificate-url">关联文件库链接</label><input id="asset-certificate-url" name="certificateUrl" type="url" value="${escapeHtml(valueOfAsset(asset, "certificateUrl"))}" placeholder="可选：发票、保修卡或说明书在文件库中的链接" /></div>
        <div class="field is-wide"><label>上传凭证与图片</label><label class="upload-zone" for="asset-files"><input id="asset-files" name="files" type="file" accept="image/*,.pdf,application/pdf" multiple /><span class="upload-icon">${icon("image", 17)}</span><span class="upload-title">拖入或选择物品实拍、发票、保修卡、说明书</span><span class="upload-hint">图片或 PDF · 保存资产时尝试同步到线上文件库，失败仍保留本地副本</span></label>${renderExistingAttachments(asset)}<div id="file-preview-list" class="file-preview-list"></div></div>
        <div class="field is-wide"><div class="ai-callout"><div class="ai-callout-copy">${icon("spark", 17)}<div><strong>AI 图片识别</strong><p>识别图片中的名称、分类、购入日期和金额，结果会先回填为可编辑草稿。</p></div></div><button class="small-button" type="button" data-action="run-ai">开始识别 ${icon("arrow", 13)}</button></div></div>
        <div class="field is-wide"><label for="asset-notes">备注信息</label><textarea id="asset-notes" name="notes" maxlength="1000" placeholder="补充型号、序列号或其他备注">${escapeHtml(valueOfAsset(asset, "notes"))}</textarea></div>
      </div>
      <div class="modal-actions"><span class="form-message" id="asset-form-message"></span><div class="modal-actions-right"><button class="secondary-button" type="button" data-action="close-modal">取消</button><button class="primary-button" type="submit">${editing ? "保存更新" : "保存资产"} <span class="button-icon">${icon("check", 14)}</span></button></div></div>
    </form>`;
  const modal = modalMarkup(content);
  modal.querySelector("#asset-name")?.focus();
}

function classifyAttachment(file) {
  if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) return "document";
  return "image";
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error || new Error("无法读取图片"));
    reader.readAsDataURL(file);
  });
}

function normalizeAiFields(response) {
  const source = response?.fields && typeof response.fields === "object" ? response.fields : response;
  if (!source || typeof source !== "object") return {};
  const fields = {};
  for (const key of AI_FIELD_KEYS) {
    const raw = source[key];
    if (raw === undefined || raw === null || raw === "") continue;
    if (["name", "category", "location", "custodian", "notes"].includes(key)) {
      fields[key] = String(raw).trim().slice(0, key === "notes" ? 1000 : 120);
      continue;
    }
    if (["purchaseDate", "exitDate"].includes(key) && /^\d{4}-\d{2}-\d{2}$/.test(String(raw))) {
      fields[key] = String(raw);
      continue;
    }
    if (key === "status" && STATUS_LABELS[String(raw)]) {
      fields[key] = String(raw);
      continue;
    }
    if (key === "value" && Number.isFinite(Number(raw)) && Number(raw) >= 0) fields[key] = Number(raw);
  }
  return fields;
}

function setFormMessage(id, message, tone = "error") {
  const target = document.querySelector(`#${id}`);
  if (!target) return;
  target.textContent = message;
  target.style.color = tone === "success" ? "#3f8058" : "";
}

async function runAiExtraction() {
  const files = activeDraft?.files || [];
  if (!files.length) {
    setFormMessage("asset-form-message", "请先上传至少一张图片或 PDF。", "error");
    showToast("请先上传识别材料", "error");
    return;
  }
  const provider = getAiProvider();
  if (!provider) {
    const message = "宿主尚未提供 AI 识别能力。请实现 window.assetLedgerHost.ai.extractAssetFields 接口。";
    setFormMessage("asset-form-message", message, "error");
    showToast("AI 识别尚未接入宿主服务", "error");
    return;
  }
  const button = document.querySelector('[data-action="run-ai"]');
  if (button) {
    button.disabled = true;
    button.innerHTML = `识别中… ${icon("spark", 13)}`;
  }
  try {
    const images = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, dataUrl: await fileToDataUrl(file) })));
    const extracted = await provider({ contractVersion: AI_CONTRACT_VERSION, files: images, requestedFields: AI_FIELD_KEYS });
    const fields = normalizeAiFields(extracted);
    const fieldMap = {
      name: "asset-name",
      category: "asset-category",
      purchaseDate: "asset-purchase-date",
      exitDate: "asset-exit-date",
      status: "asset-status",
      value: "asset-value",
      location: "asset-location",
      custodian: "asset-custodian",
      notes: "asset-notes",
    };
    let filled = 0;
    Object.entries(fieldMap).forEach(([key, id]) => {
      const input = document.querySelector(`#${id}`);
      if (!input || fields[key] === undefined || fields[key] === null || fields[key] === "") return;
      input.value = String(fields[key]).slice(0, input.maxLength > 0 ? input.maxLength : 1000);
      filled += 1;
    });
    if (!filled) throw new Error("AI 未返回可用字段");
    setFormMessage("asset-form-message", `已识别 ${filled} 个字段，请核对后保存。`, "success");
    showToast(`AI 识别完成，已回填 ${filled} 个字段`);
  } catch (error) {
    setFormMessage("asset-form-message", `AI 识别失败：${error.message || "宿主服务异常"}`, "error");
    showToast("AI 识别失败，请检查宿主连接", "error");
  } finally {
    if (button) {
      button.disabled = false;
      button.innerHTML = `开始识别 ${icon("arrow", 13)}`;
    }
  }
}

async function saveAsset(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  if (!name) {
    setFormMessage("asset-form-message", "请填写实物名称。", "error");
    return;
  }
  const certificateUrlRaw = String(formData.get("certificateUrl") || "").trim();
  const certificateUrl = validExternalUrl(certificateUrlRaw);
  if (certificateUrlRaw && !certificateUrl) {
    setFormMessage("asset-form-message", "关联文件库链接必须是 http 或 https 地址。", "error");
    return;
  }
  const status = STATUS_LABELS[String(formData.get("status"))] ? String(formData.get("status")) : "active";
  const numericValue = String(formData.get("value") || "").trim();
  const value = numericValue === "" ? null : Number(numericValue);
  if (value !== null && (!Number.isFinite(value) || value < 0)) {
    setFormMessage("asset-form-message", "物品价值必须是大于或等于 0 的数字。", "error");
    return;
  }
  const existing = state.assets.find((asset) => asset.id === activeDraft?.editingId);
  const id = existing?.id || uid("asset");
  const timestamp = nowIso();
  const files = activeDraft?.files || [];
  for (const file of files) {
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setFormMessage("asset-form-message", `文件「${file.name}」超过 25 MB，未保存。`, "error");
      return;
    }
  }
  const attachments = [...(existing?.attachments || [])];
  const newAttachments = [];
  try {
    for (const file of files) {
      const attachmentId = uid("attachment");
      const attachment = {
        id: attachmentId,
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        kind: classifyAttachment(file),
        uploadStatus: "local",
        external: null,
        createdAt: timestamp,
      };
      await repository.putAttachment({
        id: attachmentId,
        assetId: id,
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        kind: classifyAttachment(file),
        createdAt: timestamp,
        blob: file,
      });
      attachments.push(attachment);
      newAttachments.push({ file, metadata: attachment });
    }
    const logType = existing ? "update" : "create";
    const logs = Array.isArray(existing?.logs) ? [...existing.logs] : [];
    logs.push({ id: uid("log"), type: logType, content: existing ? "更新资产基础信息" : "创建资产记录", operator: getCurrentOperator(), createdAt: timestamp });
    const nextAsset = {
      id,
      name: name.slice(0, 120),
      category: String(formData.get("category") || "").trim().slice(0, 60) || "未分类",
      purchaseDate: String(formData.get("purchaseDate") || "").trim(),
      exitDate: String(formData.get("exitDate") || "").trim(),
      status,
      value,
      currency: "CNY",
      location: String(formData.get("location") || "").trim().slice(0, 120),
      custodian: String(formData.get("custodian") || "").trim().slice(0, 80),
      certificateUrl,
      notes: String(formData.get("notes") || "").trim().slice(0, 1000),
      attachments,
      logs,
      createdAt: existing?.createdAt || timestamp,
      updatedAt: timestamp,
    };
    await repository.putAsset(nextAsset);
    state.assets = [...state.assets.filter((asset) => asset.id !== id), nextAsset];
    closeModal();
    state.view = "offline";
    render();
    showToast(existing ? "资产信息已更新，更新日志已追加" : "实物资产已加入台账");
    if (newAttachments.length) void uploadNewAttachments(nextAsset, newAttachments);
  } catch (error) {
    setFormMessage("asset-form-message", `保存失败：${error.message || "本地存储异常"}`, "error");
    showToast("资产保存失败", "error");
  }
}

async function updateAttachmentState(assetId, attachmentId, changes) {
  const current = state.assets.find((asset) => asset.id === assetId);
  if (!current) return null;
  const next = {
    ...current,
    attachments: (current.attachments || []).map((attachment) => (attachment.id === attachmentId ? { ...attachment, ...changes } : attachment)),
  };
  await repository.putAsset(next);
  state.assets = state.assets.map((asset) => (asset.id === assetId ? next : asset));
  return next;
}

async function uploadNewAttachments(asset, candidates) {
  const uploader = getFileLibraryUploader();
  if (!uploader) {
    showToast("未连接线上文件库，凭证已保存到本地。", "error");
    return;
  }
  let uploadedCount = 0;
  for (const candidate of candidates) {
    const { file, metadata } = candidate;
    try {
      await updateAttachmentState(asset.id, metadata.id, { uploadStatus: "uploading" });
      const response = await uploader({
        contractVersion: FILE_LIBRARY_CONTRACT_VERSION,
        asset: { id: asset.id, name: asset.name, category: asset.category },
        attachment: { id: metadata.id, name: metadata.name, type: metadata.type, size: metadata.size, kind: metadata.kind, file },
      });
      const external = normalizeExternalUpload(response, metadata);
      await updateAttachmentState(asset.id, metadata.id, { uploadStatus: "uploaded", external, uploadError: "" });
      uploadedCount += 1;
    } catch {
      await updateAttachmentState(asset.id, metadata.id, { uploadStatus: "failed", uploadError: "upload_failed" });
      showToast(`凭证「${metadata.name}」上传失败，已保留本地附件。`, "error");
    }
  }
  render();
  if (uploadedCount) showToast(`已同步 ${uploadedCount} 个凭证到线上文件库`);
}

function renderAttachmentRows(asset) {
  const attachments = Array.isArray(asset.attachments) ? asset.attachments : [];
  const localRows = attachments.map(
    (attachment) => {
      const externalUrl = validExternalUrl(attachment.external?.url || "");
      const openControl = externalUrl
        ? `<a class="attachment-open" href="${escapeHtml(externalUrl)}" target="_blank" rel="noopener noreferrer" aria-label="打开线上附件">${icon("arrowUpRight", 13)}</a>`
        : `<button class="attachment-open" type="button" data-action="open-attachment" data-attachment-id="${escapeHtml(attachment.id)}" data-asset-id="${escapeHtml(asset.id)}" aria-label="打开本地附件">${icon("arrowUpRight", 13)}</button>`;
      return `<div class="attachment-row"><span class="attachment-icon">${icon(attachment.type?.startsWith("image/") ? "image" : "file", 14)}</span><div style="min-width:0"><div class="attachment-name">${escapeHtml(attachment.name)}</div><div class="attachment-meta">${attachmentUploadLabel(attachment)} · ${formatBytes(attachment.size)}</div></div>${openControl}</div>`;
    },
  );
  if (asset.certificateUrl) {
    localRows.push(`<a class="attachment-row" href="${escapeHtml(asset.certificateUrl)}" target="_blank" rel="noopener noreferrer"><span class="attachment-icon">${icon("link", 14)}</span><div style="min-width:0"><div class="attachment-name">文件库关联入口</div><div class="attachment-meta">打开外部文件库</div></div><span class="attachment-open">${icon("arrowUpRight", 13)}</span></a>`);
  }
  return localRows.length ? `<div class="attachment-list">${localRows.join("")}</div>` : `<div class="empty-state" style="min-height:94px;margin-top:13px"><div><strong>暂未关联凭证</strong><p>可编辑资产继续补充图片、PDF或文件库链接。</p></div></div>`;
}

function renderLogs(asset) {
  const logs = Array.isArray(asset.logs) ? [...asset.logs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) : [];
  return logs.length
    ? `<div class="log-list">${logs
        .map((log) => `<div class="log-row"><span class="log-dot"></span><div><div class="log-content">${escapeHtml(log.content)}</div><div class="log-meta">${escapeHtml(LOG_LABELS[log.type] || "资产日志")} · ${escapeHtml(log.operator || "本地用户")} · ${formatDateTime(log.createdAt)}${log.cost ? ` · ${formatMoney(log.cost)}` : ""}</div></div></div>`)
        .join("")}</div>`
    : `<div class="empty-state" style="min-height:94px;margin-top:13px"><div><strong>暂无日志</strong><p>保存资产后会自动记录第一条日志。</p></div></div>`;
}

function openDetailModal(assetId) {
  closeModal();
  const asset = state.assets.find((item) => item.id === assetId);
  if (!asset) {
    showToast("找不到这件资产", "error");
    return;
  }
  const content = `
    <div class="modal-header"><div><span class="eyebrow">Asset detail</span><h2>${escapeHtml(asset.name)}</h2><p>${escapeHtml(asset.category || "未分类")} · 最后更新 ${formatDateTime(asset.updatedAt || asset.createdAt)}</p></div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button></div>
    <div class="detail-summary"><div class="detail-stat"><div class="detail-stat-label">当前状态</div><div class="detail-stat-value">${statusBadge(asset.status)}</div></div><div class="detail-stat"><div class="detail-stat-label">物品价值</div><div class="detail-stat-value">${formatMoney(asset.value)}</div></div><div class="detail-stat"><div class="detail-stat-label">购入时间</div><div class="detail-stat-value">${formatDate(asset.purchaseDate)}</div></div><div class="detail-stat"><div class="detail-stat-label">退出时间</div><div class="detail-stat-value">${formatDate(asset.exitDate)}</div></div></div>
    <div class="detail-body-grid"><section class="detail-section"><h3>资产信息</h3><p>${icon("mapPin", 12)} ${escapeHtml(asset.location || "未设置存放位置")}</p><p>${icon("user", 12)} ${escapeHtml(asset.custodian || "未设置使用人")}</p><p>${escapeHtml(asset.notes || "暂无备注")}</p><div class="modal-divider"></div><h3>关联凭证</h3>${renderAttachmentRows(asset)}</section><section class="detail-section"><div class="detail-topline"><h3>物品日志</h3><span class="mini-pill">${icon("shield", 12)} 只增不删</span></div>${renderLogs(asset)}<form class="log-form" id="log-form" data-asset-id="${escapeHtml(asset.id)}"><div class="log-form-row"><select name="type" aria-label="日志类型"><option value="maintenance">维修保养</option><option value="usage">使用记录</option><option value="purchase">购入记录</option><option value="exit">退出记录</option><option value="other">其他日志</option></select><input name="content" required maxlength="500" placeholder="写下本次维修、保养或使用信息" /><button class="small-button is-primary" type="submit">追加 ${icon("plus", 12)}</button></div><input name="cost" type="number" min="0" step="0.01" placeholder="本次费用（可选）" /></form></section></div>
    <div class="modal-actions"><span class="form-message" id="detail-form-message">历史日志没有删除或修改入口。</span><div class="modal-actions-right"><button class="secondary-button" type="button" data-action="edit-asset" data-asset-id="${escapeHtml(asset.id)}">编辑资产 ${icon("arrowUpRight", 13)}</button><button class="primary-button" type="button" data-action="close-modal">完成 <span class="button-icon">${icon("check", 14)}</span></button></div></div>`;
  modalMarkup(content, true);
}

async function addLog(event) {
  event.preventDefault();
  const form = event.target;
  const asset = state.assets.find((item) => item.id === form.dataset.assetId);
  if (!asset) {
    setFormMessage("detail-form-message", "找不到当前资产，日志未保存。", "error");
    return;
  }
  const formData = new FormData(form);
  const content = String(formData.get("content") || "").trim();
  const costRaw = String(formData.get("cost") || "").trim();
  const cost = costRaw === "" ? null : Number(costRaw);
  if (!content) return;
  if (cost !== null && (!Number.isFinite(cost) || cost < 0)) {
    setFormMessage("detail-form-message", "日志费用必须是大于或等于 0 的数字。", "error");
    return;
  }
  const nextAsset = {
    ...asset,
    updatedAt: nowIso(),
    logs: [
      ...(asset.logs || []),
      { id: uid("log"), type: String(formData.get("type") || "other"), content: content.slice(0, 500), cost, operator: getCurrentOperator(), createdAt: nowIso() },
    ],
  };
  try {
    await repository.putAsset(nextAsset);
    state.assets = state.assets.map((item) => (item.id === asset.id ? nextAsset : item));
    closeModal();
    openDetailModal(asset.id);
    showToast("新日志已追加，历史记录保持不变");
  } catch (error) {
    setFormMessage("detail-form-message", `日志保存失败：${error.message || "本地存储异常"}`, "error");
  }
}

async function openAttachment(assetId, attachmentId) {
  const asset = state.assets.find((item) => item.id === assetId);
  const metadata = asset?.attachments?.find((item) => item.id === attachmentId);
  if (!metadata) {
    showToast("找不到附件记录", "error");
    return;
  }
  const externalUrl = validExternalUrl(metadata.external?.url || "");
  if (externalUrl) {
    window.open(externalUrl, "_blank", "noopener,noreferrer");
    return;
  }
  const popup = window.open("", "_blank", "noopener,noreferrer");
  if (!popup) {
    showToast("浏览器阻止了新窗口，请允许打开附件。", "error");
    return;
  }
  try {
    const record = await repository.getAttachment(attachmentId);
    if (!record?.blob) throw new Error("附件内容不存在");
    const url = URL.createObjectURL(record.blob);
    popup.location.href = url;
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    popup.close();
    showToast(`打开附件失败：${error.message || "本地文件不存在"}`, "error");
  }
}

async function saveOnlineConfig(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const knowledgeUrlRaw = String(formData.get("knowledgeUrl") || "").trim();
  const filesUrlRaw = String(formData.get("filesUrl") || "").trim();
  const knowledgeUrl = validExternalUrl(knowledgeUrlRaw);
  const filesUrl = validExternalUrl(filesUrlRaw);
  if ((knowledgeUrlRaw && !knowledgeUrl) || (filesUrlRaw && !filesUrl)) {
    setFormMessage("online-form-message", "入口链接必须是 http 或 https 地址。", "error");
    return;
  }
  state.online = state.online.map((source) => ({ ...source, entryUrl: source.id === "knowledge" ? knowledgeUrl : filesUrl }));
  try {
    await repository.putSetting("online", state.online);
    render();
    showToast("线上入口链接已保存");
  } catch (error) {
    setFormMessage("online-form-message", `保存失败：${error.message || "本地存储异常"}`, "error");
  }
}

function clearFilter() {
  state.search = "";
  state.filterStatus = "all";
  render();
}

function handleAppClick(event) {
  const viewTarget = event.target.closest("[data-view]");
  if (viewTarget && !viewTarget.closest(".nav-item") && viewTarget.tagName === "A") event.preventDefault();
  if (viewTarget) {
    event.preventDefault();
    state.view = viewTarget.dataset.view;
    render();
    return;
  }
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;
  const { action } = actionTarget.dataset;
  if (action === "add-asset") openAssetModal();
  if (action === "view-asset") openDetailModal(actionTarget.dataset.assetId);
  if (action === "edit-asset") {
    closeModal();
    window.setTimeout(() => openAssetModal(actionTarget.dataset.assetId), 370);
  }
  if (action === "clear-filter") clearFilter();
  if (action === "refresh-online") refreshOnline();
  if (action === "focus-online-config") document.querySelector("#knowledge-entry-url, #files-entry-url")?.focus();
}

function handleDocumentClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "close-modal") closeModal();
  if (action === "run-ai") runAiExtraction();
  if (action === "open-attachment") openAttachment(target.dataset.assetId, target.dataset.attachmentId);
  if (action === "edit-asset") {
    closeModal();
    window.setTimeout(() => openAssetModal(target.dataset.assetId), 370);
  }
}

function handleChange(event) {
  if (event.target.matches("[data-filter-status]")) {
    state.filterStatus = event.target.value;
    render();
  }
  if (event.target.id === "asset-files") {
    const selected = Array.from(event.target.files || []);
    activeDraft.files = selected;
    renderDraftPreviews();
  }
}

function handleSubmit(event) {
  if (event.target.id === "asset-search-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    state.search = String(formData.get("search") || "").trim();
    state.view = "offline";
    render();
  }
  if (event.target.id === "online-config-form") saveOnlineConfig(event);
  if (event.target.id === "asset-form") saveAsset(event);
  if (event.target.id === "log-form") addLog(event);
}

function handleKeydown(event) {
  if (event.key === "Escape" && document.querySelector(".modal-backdrop")) closeModal();
  const card = event.target.closest?.('[data-action="view-asset"]');
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openDetailModal(card.dataset.assetId);
  }
}

async function boot() {
  repository = new LocalRepository();
  try {
    state.assets = await repository.listAssets();
    state.online = mergeStoredOnline(await repository.getSetting("online"));
  } catch (error) {
    state.assets = [];
    state.online = cloneOnline(DEFAULT_ONLINE);
    showToast(`本地数据读取失败：${error.message || "存储不可用"}`, "error");
  }
  render();
  await refreshOnline({ silent: true });
}

const app = document.querySelector("#app");
app.addEventListener("click", handleAppClick);
document.addEventListener("click", handleDocumentClick);
document.addEventListener("change", handleChange);
document.addEventListener("submit", handleSubmit);
document.addEventListener("keydown", handleKeydown);

window.assetLedgerApp = {
  refreshOnline,
  openAsset: openAssetModal,
  getState: () => ({ assets: state.assets.map((asset) => ({ ...asset, logs: [...(asset.logs || [])], attachments: [...(asset.attachments || [])] })), online: cloneOnline(state.online) }),
};

boot();
