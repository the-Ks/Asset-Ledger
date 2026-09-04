const DB_NAME = "asset-ledger-local";
const DB_VERSION = 2;
const ASSET_FALLBACK_KEY = "asset-ledger-assets-v1";
const ONLINE_FALLBACK_KEY = "asset-ledger-online-v1";
const ALLOCATION_REQUESTS_FALLBACK_KEY = "asset-ledger-allocation-requests-v1";
const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024;
const AI_CONTRACT_VERSION = "asset-ledger.ai.extract-fields.v1";
const FILE_LIBRARY_CONTRACT_VERSION = "asset-ledger.file-library.upload.v1";
const ACCESS_CONTRACT_VERSION = "asset-ledger.access-control.v1";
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

const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "全部状态" },
  { value: "active", label: "使用中" },
  { value: "maintenance", label: "维修中" },
  { value: "worn", label: "已损耗" },
];

const ALLOCATION_SCOPE_OPTIONS = [
  { value: "all", label: "全部使用关系" },
  { value: "public", label: "公司公共" },
  { value: "assigned", label: "已分配" },
  { value: "shared", label: "多人共享" },
];

const FILTER_OPTIONS = {
  filterStatus: STATUS_FILTER_OPTIONS,
  allocationStatus: STATUS_FILTER_OPTIONS,
  allocationScope: ALLOCATION_SCOPE_OPTIONS,
};

const OWNERSHIP_OPTIONS = [
  { value: "company", label: "公司资产", description: "可进入公共资源池调配", icon: "box" },
  { value: "personal", label: "个人资产", description: "仅归本人，不参与调配", icon: "user" },
];

const ASSET_STATUS_OPTIONS = [
  { value: "active", label: "使用中", description: "当前正常使用", icon: "check" },
  { value: "maintenance", label: "维修中", description: "正在维修或保养", icon: "wrench" },
  { value: "worn", label: "已损耗", description: "已退出使用", icon: "layers" },
];

const LOG_LABELS = {
  create: "创建记录",
  update: "更新信息",
  maintenance: "维修保养",
  usage: "使用记录",
  purchase: "购入记录",
  exit: "退出记录",
  other: "其他日志",
};

const REQUEST_STATUS_LABELS = {
  pending: "待审批",
  approved: "已同意",
  rejected: "已拒绝",
};

const REQUEST_STATUS_CLASSES = {
  pending: "is-pending",
  approved: "is-approved",
  rejected: "is-rejected",
};

const DEFAULT_ACCESS_CONTEXT = {
  actor: { id: "local-owner", name: "本地老板", role: "owner" },
  members: [
    { id: "local-owner", name: "本地老板", role: "owner" },
    { id: "employee-a", name: "员工 A", role: "member" },
    { id: "employee-b", name: "员工 B", role: "member" },
    { id: "employee-c", name: "员工 C", role: "member" },
  ],
  permissions: {},
};

const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="6" height="6" rx="1.2"/><rect x="15" y="3" width="6" height="6" rx="1.2"/><rect x="3" y="15" width="6" height="6" rx="1.2"/><rect x="15" y="15" width="6" height="6" rx="1.2"/>',
  box: '<path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/>',
  book: '<path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12H7a2 2 0 0 1-2-2V4.5Z"/><path d="M7 19a2 2 0 0 1 2-2h10M9 8h6M9 12h6"/>',
  files: '<path d="M8 4h8l3 3v13H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M16 4v4h4M4 8H3a1 1 0 0 0-1 1v10a2 2 0 0 0 2 2h10M10 12h5M10 16h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M5 19 19 5M9 5h10v10"/>',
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
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.7M8.2 13.2l7.6 3.7"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.5a2.7 2.7 0 0 1 0 5.2M16.5 13.5a5 5 0 0 1 4 4.5"/>',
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
  access: {
    actor: { ...DEFAULT_ACCESS_CONTEXT.actor },
    members: DEFAULT_ACCESS_CONTEXT.members.map((member) => ({ ...member })),
    permissions: {},
  },
  accessSource: "local-demo",
  requests: [],
  search: "",
  filterStatus: "all",
  allocationSearch: "",
  allocationStatus: "all",
  allocationScope: "all",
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

function cloneAccess(context) {
  return {
    actor: { ...(context?.actor || DEFAULT_ACCESS_CONTEXT.actor) },
    members: (Array.isArray(context?.members) ? context.members : DEFAULT_ACCESS_CONTEXT.members).map((member) => ({ ...member })),
    permissions: { ...(context?.permissions || {}) },
  };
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

function getAssetOwnershipType(asset) {
  return asset?.ownershipType === "personal" ? "personal" : "company";
}

function getAssetAssigneeIds(asset) {
  const ids = Array.isArray(asset?.assigneeIds)
    ? asset.assigneeIds
    : Array.isArray(asset?.allocation?.userIds)
      ? asset.allocation.userIds
      : [];
  return [...new Set(ids.map((id) => String(id || "").trim()).filter(Boolean))];
}

function getAssetAssigneeNames(asset) {
  const storedNames = Array.isArray(asset?.assigneeNames) ? asset.assigneeNames : [];
  return getAssetAssigneeIds(asset).map((id, index) => getMemberName(id, storedNames[index] || "未知成员"));
}

function normalizeAsset(asset) {
  const ownershipType = getAssetOwnershipType(asset);
  const existingOwnerId = String(asset?.ownerId || "").trim();
  const ownerId = ownershipType === "personal" ? existingOwnerId || getActorId() : null;
  const ownerName = ownershipType === "personal" ? String(asset?.ownerName || getMemberName(ownerId, getActorName())).slice(0, 80) : "";
  const assigneeIds = ownershipType === "company" ? getAssetAssigneeIds(asset) : [];
  const assigneeNames = assigneeIds.map((id) => getMemberName(id, "未知成员"));
  return {
    ...asset,
    ownershipType,
    ownerId,
    ownerName,
    assigneeIds,
    assigneeNames,
  };
}

function isCompanyAsset(asset) {
  return getAssetOwnershipType(asset) === "company";
}

function isCompanyPublic(asset) {
  return isCompanyAsset(asset) && getAssetAssigneeIds(asset).length === 0;
}

function canViewAsset(asset) {
  if (hasPermission("viewAll")) return true;
  if (getAssetOwnershipType(asset) === "personal") return asset.ownerId === getActorId();
  const assigneeIds = getAssetAssigneeIds(asset);
  return assigneeIds.length === 0 || assigneeIds.includes(getActorId());
}

function getVisibleAssets() {
  return state.assets.filter(canViewAsset);
}

function getAssetAllocationLabel(asset) {
  if (getAssetOwnershipType(asset) === "personal") return `个人资产 · ${asset.ownerName || getMemberName(asset.ownerId, "未标注所有人")}`;
  const names = getAssetAssigneeNames(asset);
  if (!names.length) return "公司公共资源";
  return names.length > 1 ? `公司共用 · ${names.join("、")}` : `公司资产 · ${names[0]}`;
}

function getAssetAllocationDetail(asset) {
  if (getAssetOwnershipType(asset) === "personal") return `个人所有：${asset.ownerName || getMemberName(asset.ownerId, "未标注")}`;
  const names = getAssetAssigneeNames(asset);
  return names.length ? `当前使用人：${names.join("、")}` : "当前归属：公司公共资源";
}

function requestStatusBadge(status) {
  const safeStatus = REQUEST_STATUS_LABELS[status] ? status : "pending";
  return `<span class="request-status ${REQUEST_STATUS_CLASSES[safeStatus]}">${REQUEST_STATUS_LABELS[safeStatus]}</span>`;
}

function normalizeRequest(request) {
  return {
    id: String(request?.id || uid("request")).slice(0, 180),
    assetId: String(request?.assetId || "").slice(0, 180),
    assetName: String(request?.assetName || "未命名资产").slice(0, 120),
    requesterId: String(request?.requesterId || "").slice(0, 160),
    requesterName: String(request?.requesterName || "未命名员工").slice(0, 80),
    status: REQUEST_STATUS_LABELS[request?.status] ? request.status : "pending",
    note: String(request?.note || "").slice(0, 300),
    createdAt: request?.createdAt || nowIso(),
    reviewedAt: request?.reviewedAt || "",
    reviewerId: String(request?.reviewerId || "").slice(0, 160),
    reviewerName: String(request?.reviewerName || "").slice(0, 80),
  };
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

function normalizeRole(value) {
  const role = String(value || "").trim().toLowerCase();
  return ["owner", "admin", "main", "boss", "主账号", "老板"].includes(role) ? "owner" : "member";
}

function normalizeAccessContext(payload) {
  const source = payload && typeof payload === "object" ? payload : {};
  const actorSource = source.actor || source.currentUser || source.user || {};
  const actorRole = normalizeRole(actorSource.role || source.role || "member");
  const actor = {
    id: String(actorSource.id || actorSource.userId || (actorRole === "owner" ? "local-owner" : "local-member")).slice(0, 160),
    name: String(actorSource.name || actorSource.displayName || (actorRole === "owner" ? "主账号" : "当前员工")).slice(0, 80),
    role: actorRole,
  };
  const rawMembers = Array.isArray(source.members) ? source.members : [];
  const members = rawMembers
    .map((member) => ({
      id: String(member?.id || member?.userId || "").slice(0, 160),
      name: String(member?.name || member?.displayName || "未命名成员").slice(0, 80),
      role: normalizeRole(member?.role),
    }))
    .filter((member) => member.id);
  if (!members.some((member) => member.id === actor.id)) members.unshift(actor);
  const uniqueMembers = [...new Map(members.map((member) => [member.id, member])).values()];
  return {
    actor,
    members: uniqueMembers,
    permissions: source.permissions && typeof source.permissions === "object" ? { ...source.permissions } : {},
  };
}

async function loadAccessContext() {
  const bridge = getHostBridge();
  const provider = bridge?.access?.getContext;
  if (typeof provider !== "function") {
    const fallback = cloneAccess(DEFAULT_ACCESS_CONTEXT);
    try {
      const legacyUser = bridge?.getCurrentUser?.();
      if (legacyUser && typeof legacyUser === "object" && (legacyUser.id || legacyUser.name)) {
        fallback.actor = {
          id: String(legacyUser.id || "local-owner").slice(0, 160),
          name: String(legacyUser.name || "本地老板").slice(0, 80),
          role: "owner",
        };
        fallback.members = [{ ...fallback.actor }, ...fallback.members.filter((member) => member.id !== fallback.actor.id)];
      }
    } catch {
      // 本地演示身份不依赖宿主身份接口。
    }
    return { context: normalizeAccessContext(fallback), source: "local-demo" };
  }
  try {
    const payload = await provider({ contractVersion: ACCESS_CONTRACT_VERSION });
    return { context: normalizeAccessContext(payload), source: "host" };
  } catch (error) {
    showToast(`宿主权限读取失败：${error.message || "已切换为本地演示身份"}`, "error");
    return { context: normalizeAccessContext(DEFAULT_ACCESS_CONTEXT), source: "local-demo" };
  }
}

function hasPermission(permissionName) {
  const explicit = state.access.permissions?.[permissionName];
  if (typeof explicit === "boolean") return explicit;
  if (state.access.actor.role === "owner") return ["viewAll", "manageAllocation", "approveRequests"].includes(permissionName);
  return ["requestAllocation", "returnOwnCompany"].includes(permissionName);
}

function getActorId() {
  return String(state.access.actor?.id || "local-owner");
}

function getActorName() {
  return String(state.access.actor?.name || "本地用户");
}

function getMember(memberId) {
  return state.access.members.find((member) => member.id === memberId) || null;
}

function getMemberName(memberId, fallback = "未知成员") {
  return getMember(memberId)?.name || fallback;
}

function getAssignableMembers() {
  const employees = state.access.members.filter((member) => member.id !== getActorId() && member.role !== "owner");
  return employees.length ? employees : state.access.members.filter((member) => member.id !== getActorId());
}

async function authorizeHost(action, asset, details = {}) {
  const bridge = getHostBridge();
  const authorize = bridge?.access?.authorize;
  if (typeof authorize !== "function") return;
  const response = await authorize({
    contractVersion: ACCESS_CONTRACT_VERSION,
    action,
    actor: state.access.actor,
    asset: asset
      ? {
          id: asset.id,
          name: asset.name,
          ownershipType: getAssetOwnershipType(asset),
          ownerId: asset.ownerId || null,
          assigneeIds: getAssetAssigneeIds(asset),
        }
      : null,
    ...details,
  });
  if (response === false || response?.allowed === false) throw new Error(response?.reason || "宿主权限拒绝了本次操作");
}

function getCurrentOperator() {
  if (state.access?.actor?.name) return getActorName();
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
        if (!db.objectStoreNames.contains("allocationRequests")) db.createObjectStore("allocationRequests", { keyPath: "id" });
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

  async listAllocationRequests() {
    const db = await this.open();
    if (!db) return this.readFallbackRequests();
    const transaction = db.transaction("allocationRequests", "readonly");
    return (await requestToPromise(transaction.objectStore("allocationRequests").getAll())) || [];
  }

  async putAllocationRequest(request) {
    const db = await this.open();
    if (!db) {
      const requests = this.readFallbackRequests().filter((item) => item.id !== request.id);
      requests.push(request);
      window.localStorage.setItem(ALLOCATION_REQUESTS_FALLBACK_KEY, JSON.stringify(requests));
      return;
    }
    const transaction = db.transaction("allocationRequests", "readwrite");
    await requestToPromise(transaction.objectStore("allocationRequests").put(request));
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

  readFallbackRequests() {
    try {
      const raw = window.localStorage.getItem(ALLOCATION_REQUESTS_FALLBACK_KEY);
      const requests = raw ? JSON.parse(raw) : [];
      return Array.isArray(requests) ? requests : [];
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
  const assets = getVisibleAssets();
  const total = assets.length;
  const active = assets.filter((asset) => asset.status === "active").length;
  const maintenance = assets.filter((asset) => asset.status === "maintenance").length;
  const worn = assets.filter((asset) => asset.status === "worn").length;
  const value = assets.reduce((sum, asset) => sum + (Number(asset.value) || 0), 0);
  return { total, active, maintenance, worn, value };
}

const METRIC_BREAKDOWN_CONFIG = {
  total: { title: "资产分类", description: "按分类查看当前可见资产数量。", summary: (data) => `${data.assets.length} 件` },
  active: { title: "使用中分类", description: "只统计当前处于使用中的资产。", summary: (data) => `${data.assets.length} 件` },
  maintenance: { title: "维修中分类", description: "只统计当前需要维修关注的资产。", summary: (data) => `${data.assets.length} 件` },
  value: { title: "价值分类", description: "按资产分类汇总当前记录的物品价值。", summary: (data) => formatMoney(data.value) },
};

function getMetricBreakdown(metricKey) {
  const visibleAssets = getVisibleAssets();
  const assets = metricKey === "active"
    ? visibleAssets.filter((asset) => asset.status === "active")
    : metricKey === "maintenance"
      ? visibleAssets.filter((asset) => asset.status === "maintenance")
      : visibleAssets;
  const groups = new Map();
  assets.forEach((asset) => {
    const category = String(asset.category || "").trim() || "未分类";
    const group = groups.get(category) || { name: category, count: 0, value: 0, assets: [] };
    group.count += 1;
    group.value += Number(asset.value) || 0;
    group.assets.push(asset);
    groups.set(category, group);
  });
  const categories = [...groups.values()]
    .map((group) => ({ ...group, assets: group.assets.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "zh-CN")) }))
    .sort((a, b) => b.count - a.count || b.value - a.value || a.name.localeCompare(b.name, "zh-CN"));
  return { assets, categories, value: assets.reduce((sum, asset) => sum + (Number(asset.value) || 0), 0) };
}

function renderMetricPopover(metricKey) {
  const config = METRIC_BREAKDOWN_CONFIG[metricKey];
  if (!config) return "";
  const data = getMetricBreakdown(metricKey);
  const categoryMarkup = data.categories.length
    ? data.categories
        .map(
          (category, index) => `<div class="metric-breakdown-row"><div class="metric-breakdown-main"><span class="metric-category-mark">${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(category.name)}</strong><small>${category.count} 件资产</small></div></div><strong class="metric-breakdown-value">${metricKey === "value" ? formatMoney(category.value) : `${category.count} 件`}</strong><div class="metric-breakdown-assets">${category.assets.slice(0, 3).map((asset) => `<span>${escapeHtml(asset.name || "未命名资产")}</span>`).join("")}${category.assets.length > 3 ? `<span>还有 ${category.assets.length - 3} 件</span>` : ""}</div></div>`,
        )
        .join("")
    : `<div class="metric-breakdown-empty">${icon("box", 15)}<span>暂无符合条件的资产。</span></div>`;
  return `<div class="metric-popover" id="metric-popover-${metricKey}" data-metric-popover hidden><div class="metric-popover-head"><div><span class="metric-popover-label">分类明细</span><strong>${config.title}</strong><p>${config.description}</p></div><span class="metric-popover-total">${config.summary(data)}</span></div><div class="metric-breakdown-list">${categoryMarkup}</div></div>`;
}

function getRecentLogs(limit = 5) {
  return getVisibleAssets()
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
    ["activity", "最近动态", "clock"],
    ["allocation", "资源调配", "share"],
    ["online", "线上资产", "layers"],
    ["offline", "线下资产", "box"],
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
          <div class="footnote-line"><span>当前身份</span><span>${escapeHtml(state.access.actor?.role === "owner" ? "主账号" : "子账号")}</span></div>
          <div class="footnote-line"><span>版本</span><span>0.1.0</span></div>
        </div>
      </aside>
    </div>`;
}

function renderTopbar() {
  const titles = { overview: "总览", activity: "最近动态", allocation: "资源调配", online: "线上资产", offline: "线下资产" };
  const roleLabel = state.access.actor?.role === "owner" ? "主账号" : "子账号";
  const sourceLabel = state.accessSource === "host" ? "宿主权限" : "本地演示";
  return `
    <header class="topbar">
      <div class="crumbs"><span>资产工作台</span><span>/</span><strong>${titles[state.view]}</strong></div>
      <div class="topbar-actions">
        <span class="mini-pill">${icon("shield", 13)} ${roleLabel} · ${sourceLabel}</span>
        <span class="avatar" aria-label="当前用户">${escapeHtml(getActorName().slice(0, 2).toUpperCase())}</span>
      </div>
    </header>`;
}

function renderMetric(label, value, caption, iconName, tone, delay, metricKey = "") {
  const interactive = Boolean(metricKey);
  const element = interactive ? "button" : "section";
  const attributes = interactive
    ? ` type="button" data-metric-key="${escapeHtml(metricKey)}" aria-expanded="false" aria-controls="metric-popover-${escapeHtml(metricKey)}" aria-label="查看${escapeHtml(label)}分类明细"`
    : "";
  return `
    <div class="bezel reveal metric-bezel ${interactive ? "is-interactive" : ""} ${delay}">
      <${element} class="card-core metric-card ${tone} ${interactive ? "is-interactive" : ""}"${attributes}>
        <div class="metric-topline">
          <span class="metric-label">${label}</span>
          <span class="metric-symbol">${icon(iconName, 15)}</span>
        </div>
        <div class="metric-value">${value}</div>
        <div class="metric-caption">${caption}</div>
      </${element}>
      ${interactive ? renderMetricPopover(metricKey) : ""}
    </div>`;
}

function closeMetricPopover() {
  const shell = document.querySelector(".metric-bezel.is-open");
  if (!shell) return;
  shell.classList.remove("is-open");
  shell.querySelector("[data-metric-key]")?.setAttribute("aria-expanded", "false");
  shell.querySelector("[data-metric-popover]")?.setAttribute("hidden", "");
}

function toggleMetricPopover(trigger) {
  const shell = trigger.closest(".metric-bezel");
  const popover = shell?.querySelector("[data-metric-popover]");
  if (!shell || !popover) return;
  const shouldOpen = !shell.classList.contains("is-open");
  closeMetricPopover();
  if (!shouldOpen) return;
  shell.classList.add("is-open");
  trigger.setAttribute("aria-expanded", "true");
  popover.removeAttribute("hidden");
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

function renderActivity(limit = 5) {
  const logs = getRecentLogs(limit);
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

function renderActivityPage() {
  const activityCount = getRecentLogs(40).length;
  return `
    <section class="view-heading reveal">
      <div><span class="eyebrow">Activity timeline</span><h1>最近动态</h1><p>所有重要动作都留在时间线上，方便追踪资产从购入、使用到维修和调配的变化。</p></div>
      <div class="heading-actions"><span class="mini-pill">${icon("clock", 13)} 最近 ${activityCount} 条</span></div>
    </section>
    <div class="bezel reveal delay-1">
      <section class="card-core activity-card activity-page-card">
        <div class="section-topline"><div><h2 class="section-title">资产时间线</h2><p class="section-description">按发生时间倒序排列，日志只允许新增，不会被删除。</p></div>${icon("clock", 18)}</div>
        ${renderActivity(40)}
      </section>
    </div>`;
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
      ${renderMetric("线下资产总数", stats.total, "件实物正在台账中", "box", "is-forest", "delay-1", "total")}
      ${renderMetric("使用中", stats.active, "件资产保持活跃", "check", "is-mint", "delay-2", "active")}
      ${renderMetric("维修中", stats.maintenance, "件资产需要关注", "wrench", "is-sand", "delay-3", "maintenance")}
      ${renderMetric("资产总价值", formatMoney(stats.value), latest ? `最近更新 ${formatDateTime(latest.createdAt)}` : "等待第一笔购入记录", "layers", "is-rose", "delay-1", "value")}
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
      </div>
      <div class="overview-column">
        ${renderSourceMini(state.online[0], "delay-1")}
        ${renderSourceMini(state.online[1], "delay-2")}
      </div>
    </section>`;
}

function matchesSearch(asset) {
  const query = state.search.trim().toLowerCase();
  if (!query) return true;
  return [asset.name, asset.category, asset.location, asset.custodian, asset.ownerName, ...getAssetAssigneeNames(asset), getAssetAllocationLabel(asset), asset.notes]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query));
}

function renderAssetCard(asset, index) {
  return `
    <div class="bezel reveal ${index % 3 === 1 ? "delay-1" : index % 3 === 2 ? "delay-2" : ""}" data-action="view-asset" data-asset-id="${escapeHtml(asset.id)}" role="button" tabindex="0">
      <article class="card-core asset-card">
        <div class="asset-topline"><span class="asset-category">${escapeHtml(asset.category || "未分类")}</span><span class="asset-scope">${escapeHtml(getAssetOwnershipType(asset) === "personal" ? "个人资产" : isCompanyPublic(asset) ? "公司公共" : "公司调配")}</span>${statusBadge(asset.status)}</div>
        <h2 class="asset-name">${escapeHtml(asset.name)}</h2>
        <div class="asset-location">${icon("mapPin", 13)} ${escapeHtml(asset.location || "未设置存放位置")}</div>
        <div class="asset-assignment">${icon(getAssetOwnershipType(asset) === "personal" ? "user" : "share", 13)} ${escapeHtml(getAssetAllocationLabel(asset))}</div>
        <div class="asset-bottomline"><div><div class="asset-value-label">物品价值</div><div class="asset-value">${formatMoney(asset.value)}</div></div><div class="asset-date">购入<br />${formatDate(asset.purchaseDate)}</div></div>
      </article>
    </div>`;
}

function renderFilterDropdown({ key, id, value, options, ariaLabel }) {
  const selected = options.find((option) => option.value === value) || options[0];
  const menuId = `${id}-options`;
  return `<div class="status-filter" data-filter-menu="${escapeHtml(key)}"><button class="filter-select" id="${escapeHtml(id)}" type="button" data-filter-trigger data-filter-key="${escapeHtml(key)}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${escapeHtml(menuId)}"><span>${escapeHtml(selected.label)}</span><span class="filter-select-chevron">${icon("chevron", 15)}</span></button><div class="status-filter-menu" id="${escapeHtml(menuId)}" role="listbox" aria-label="${escapeHtml(ariaLabel)}" hidden>${options.map((option) => `<button class="status-filter-option ${option.value === selected.value ? "is-selected" : ""}" type="button" role="option" data-filter-option="${escapeHtml(option.value)}" data-filter-key="${escapeHtml(key)}" aria-selected="${option.value === selected.value}"><span>${escapeHtml(option.label)}</span><span class="status-filter-check">${icon("check", 13)}</span></button>`).join("")}</div></div>`;
}

function renderStatusFilter() {
  return renderFilterDropdown({ key: "filterStatus", id: "asset-status-filter", value: state.filterStatus, options: STATUS_FILTER_OPTIONS, ariaLabel: "筛选状态" });
}

function renderAllocationFilters(total, filtered) {
  const hasFilters = Boolean(state.allocationSearch.trim() || state.allocationStatus !== "all" || state.allocationScope !== "all");
  const countLabel = hasFilters ? `显示 ${filtered.length} / ${total} 件` : `${total} 件资产`;
  return `<div class="allocation-toolbar"><form class="search-form allocation-search-form" id="allocation-search-form"><span>${icon("search", 15)}</span><label class="sr-only" for="allocation-search">搜索公司资产</label><input id="allocation-search" name="search" value="${escapeHtml(state.allocationSearch)}" placeholder="搜索资产、分类或使用人" /><button type="submit" aria-label="搜索公司资产">${icon("arrow", 14)}</button></form>${renderFilterDropdown({ key: "allocationStatus", id: "allocation-status-filter", value: state.allocationStatus, options: STATUS_FILTER_OPTIONS, ariaLabel: "筛选公司资产状态" })}${renderFilterDropdown({ key: "allocationScope", id: "allocation-scope-filter", value: state.allocationScope, options: ALLOCATION_SCOPE_OPTIONS, ariaLabel: "筛选使用关系" })}<span class="mini-pill allocation-count">${icon("box", 13)} ${countLabel}</span></div>`;
}

function renderOffline() {
  const visibleAssets = getVisibleAssets();
  const filtered = visibleAssets
    .filter((asset) => state.filterStatus === "all" || asset.status === state.filterStatus)
    .filter(matchesSearch)
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
  const countLabel = state.search || state.filterStatus !== "all" ? `显示 ${filtered.length} / ${visibleAssets.length} 件` : `${visibleAssets.length} 件资产`;
  return `
    <section class="view-heading reveal">
      <div><span class="eyebrow">Physical assets</span><h1>线下资产</h1><p>${hasPermission("viewAll") ? "公司全部实物资产都在这里；个人资产不会进入公司调配。" : "这里展示公司公共资源和你名下的资产；其他员工的私有或独占资产不可见。"}</p></div>
      <div class="heading-actions"><button class="primary-button" type="button" data-action="add-asset">新增实物资产 <span class="button-icon">${icon("plus", 14)}</span></button></div>
    </section>
    <div class="toolbar reveal delay-1">
      <form class="search-form" id="asset-search-form"><span>${icon("search", 15)}</span><label class="sr-only" for="asset-search">搜索资产</label><input id="asset-search" name="search" value="${escapeHtml(state.search)}" placeholder="搜索名称、分类、位置或使用人" /><button type="submit" aria-label="搜索">${icon("arrow", 14)}</button></form>
      <label class="sr-only" for="asset-status-filter">筛选状态</label>${renderStatusFilter()}
      <span class="mini-pill">${icon("box", 13)} ${countLabel}</span>
    </div>
    ${filtered.length ? `<section class="asset-list">${filtered.map(renderAssetCard).join("")}</section>` : `<div class="bezel reveal delay-2"><div class="card-core empty-state"><div><strong>${visibleAssets.length ? "没有符合条件的资产" : "从第一件实物开始"}</strong><p>${visibleAssets.length ? "试试更换搜索词或状态筛选。" : "记录购入信息、凭证和后续维修日志，形成一条完整的资产轨迹。"}</p>${visibleAssets.length ? `<button class="secondary-button" type="button" data-action="clear-filter">清除筛选</button>` : `<button class="primary-button" type="button" data-action="add-asset">新增第一件资产 <span class="button-icon">${icon("plus", 14)}</span></button>`}</div></div></div>`}`;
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
        <div class="section-topline"><div><h2 class="section-title">入口与连接</h2><p class="section-description">入口链接可以本地保存；数量和分类只能由宿主桥接同步，避免手工数据冒充实时结果。</p></div></div>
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

function getPendingAllocationRequest(assetId = "") {
  return state.requests.find((request) => request.status === "pending" && (!assetId || request.assetId === assetId) && request.requesterId === getActorId());
}

function canManageAllocation(asset) {
  return Boolean(asset && isCompanyAsset(asset) && hasPermission("manageAllocation"));
}

function canReturnAllocation(asset) {
  return Boolean(asset && isCompanyAsset(asset) && hasPermission("returnOwnCompany") && getAssetAssigneeIds(asset).includes(getActorId()));
}

function canRequestAllocation(asset) {
  return Boolean(
    asset &&
      isCompanyAsset(asset) &&
      isCompanyPublic(asset) &&
      asset.status !== "worn" &&
      hasPermission("requestAllocation") &&
      !getPendingAllocationRequest(asset.id),
  );
}

function renderAllocationActions(asset, compact = false) {
  if (!isCompanyAsset(asset)) return `<span class="allocation-locked">个人资产不可调配</span>`;
  if (canManageAllocation(asset)) return `<button class="small-button ${compact ? "" : "is-primary"}" type="button" data-action="manage-allocation" data-asset-id="${escapeHtml(asset.id)}">${icon("share", 13)} 调整使用人</button>`;
  if (canReturnAllocation(asset)) return `<button class="small-button" type="button" data-action="return-allocation" data-asset-id="${escapeHtml(asset.id)}">${icon("arrow", 13)} 归还公共</button>`;
  if (getPendingAllocationRequest(asset.id)) return `<button class="small-button" type="button" disabled>申请审批中</button>`;
  if (canRequestAllocation(asset)) return `<button class="small-button is-primary" type="button" data-action="request-allocation" data-asset-id="${escapeHtml(asset.id)}">申请使用 ${icon("arrowUpRight", 13)}</button>`;
  return `<span class="allocation-locked">${isCompanyPublic(asset) ? "等待主账号分配" : "当前由其他员工使用"}</span>`;
}

function renderAllocationRequests() {
  const requests = (hasPermission("approveRequests")
    ? state.requests.filter((request) => request.status === "pending")
    : state.requests.filter((request) => request.requesterId === getActorId())
  ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  if (!requests.length) {
    return `<div class="empty-state allocation-empty"><div><strong>${hasPermission("approveRequests") ? "暂无待审批申请" : "还没有申请记录"}</strong><p>${hasPermission("approveRequests") ? "员工申请公司公共资源后，会在这里等待你的处理。" : "在公司公共资源卡片上点击“申请使用”，提交后等待主账号审批。"}</p></div></div>`;
  }
  return `<div class="request-list">${requests
    .map((request) => {
      const asset = state.assets.find((item) => item.id === request.assetId);
      const ownerActions = hasPermission("approveRequests") && request.status === "pending"
        ? `<div class="request-actions"><button class="small-button is-primary" type="button" data-action="approve-request" data-request-id="${escapeHtml(request.id)}">同意</button><button class="small-button" type="button" data-action="reject-request" data-request-id="${escapeHtml(request.id)}">拒绝</button></div>`
        : requestStatusBadge(request.status);
      return `<div class="request-row"><div class="request-mark">${icon("users", 15)}</div><div class="request-copy"><strong>${escapeHtml(request.assetName)}</strong><span>${escapeHtml(request.requesterName)} · ${formatDateTime(request.createdAt)}${asset ? ` · ${escapeHtml(getAssetAllocationLabel(asset))}` : " · 资产记录不存在"}</span></div><div class="request-side">${ownerActions}</div></div>`;
    })
    .join("")}</div>`;
}

function renderAllocationAssetRow(asset) {
  return `<div class="allocation-row"><div class="allocation-row-main"><button class="allocation-asset-link" type="button" data-action="view-asset" data-asset-id="${escapeHtml(asset.id)}">${escapeHtml(asset.name)} ${icon("arrowUpRight", 12)}</button><span>${escapeHtml(getAssetAllocationDetail(asset))} · ${escapeHtml(STATUS_LABELS[asset.status] || "未标记状态")}</span></div><div class="allocation-row-side">${renderAllocationActions(asset, true)}</div></div>`;
}

function matchesAllocationSearch(asset) {
  const query = state.allocationSearch.trim().toLowerCase();
  if (!query) return true;
  return [asset.name, asset.category, asset.location, ...getAssetAssigneeNames(asset), getAssetAllocationLabel(asset)]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query));
}

function matchesAllocationScope(asset) {
  const assigneeCount = getAssetAssigneeIds(asset).length;
  return state.allocationScope === "all"
    || (state.allocationScope === "public" && assigneeCount === 0)
    || (state.allocationScope === "assigned" && assigneeCount === 1)
    || (state.allocationScope === "shared" && assigneeCount > 1);
}

function getFilteredAllocationAssets(assets) {
  return assets
    .filter((asset) => state.allocationStatus === "all" || asset.status === state.allocationStatus)
    .filter(matchesAllocationScope)
    .filter(matchesAllocationSearch);
}

function renderAllocation() {
  const visibleAssets = getVisibleAssets();
  const companyAssets = visibleAssets.filter(isCompanyAsset).sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
  const filteredCompanyAssets = getFilteredAllocationAssets(companyAssets);
  const publicAssets = companyAssets.filter(isCompanyPublic);
  const sharedAssets = companyAssets.filter((asset) => getAssetAssigneeIds(asset).length > 1);
  const pendingRequests = state.requests.filter((request) => request.status === "pending");
  const ownerView = hasPermission("approveRequests");
  return `
    <section class="view-heading reveal">
      <div><span class="eyebrow">Ownership & allocation</span><h1>资源调配</h1><p>${ownerView ? "主账号可查看全部资产、审批员工申请并调整公司资产使用人；个人资产始终不参与调配。" : "子账号可查看公司公共资源和自己名下资产；申请使用或归还公司资产都留在这条记录里。"}</p></div>
      <div class="heading-actions"><span class="mini-pill">${icon(ownerView ? "shield" : "users", 13)} ${ownerView ? "全量视图" : "本人视图"}</span></div>
    </section>
    <section class="metric-grid">
      ${renderMetric("公司资产", companyAssets.length, "可进入公共资源池", "box", "is-forest", "delay-1")}
      ${renderMetric("公共资源", publicAssets.length, "等待员工申请使用", "layers", "is-mint", "delay-2")}
      ${renderMetric("共享资产", sharedAssets.length, "多人共同使用中", "share", "is-sand", "delay-3")}
      ${renderMetric(ownerView ? "待处理申请" : "我的申请", ownerView ? pendingRequests.length : state.requests.filter((request) => request.requesterId === getActorId() && request.status === "pending").length, ownerView ? "需要主账号审批" : "等待主账号审批", "clock", "is-rose", "delay-1")}
    </section>
    <section class="allocation-layout">
      <div class="bezel reveal delay-2"><section class="card-core allocation-panel"><div class="section-topline"><div><h2 class="section-title">${ownerView ? "员工申请" : "我的申请"}</h2><p class="section-description">${ownerView ? "同意后会把申请人加入该公司资产的使用人列表。" : "申请只针对公司公共资源，审批结果由主账号决定。"}</p></div>${icon("users", 18)}</div>${renderAllocationRequests()}</section></div>
      <div class="bezel reveal delay-3"><section class="card-core allocation-panel"><div class="section-topline"><div><h2 class="section-title">公司资产池</h2><p class="section-description">${ownerView ? "选择多人即可形成共享使用；取消全部选择即回到公司公共。" : "你只能操作自己名下的公司资产，不能调配个人资产。"}</p></div>${icon("share", 18)}</div>${companyAssets.length ? `${renderAllocationFilters(companyAssets.length, filteredCompanyAssets)}${filteredCompanyAssets.length ? `<div class="allocation-list">${filteredCompanyAssets.map(renderAllocationAssetRow).join("")}</div>` : `<div class="empty-state allocation-empty"><div><strong>没有符合条件的资产</strong><p>试试更换关键词、状态或使用关系。</p><button class="secondary-button" type="button" data-action="clear-allocation-filter">清除筛选</button></div></div>`}` : `<div class="empty-state allocation-empty"><div><strong>暂无可见的公司资产</strong><p>个人资产不显示在公司资产池中。</p></div></div>`}</section></div>
    </section>`;
}

function renderApp() {
  const view = state.view === "activity" ? renderActivityPage() : state.view === "offline" ? renderOffline() : state.view === "allocation" ? renderAllocation() : state.view === "online" ? renderOnline() : renderOverview();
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

function renderChoiceGroup({ name, selected, options, idPrefix, ariaLabel, disabled = false }) {
  const selectedValue = options.some((option) => option.value === selected) ? selected : options[0]?.value;
  const groupClass = name === "ownershipType" ? "is-ownership" : "is-status";
  return `<div class="choice-group ${groupClass}" role="radiogroup" aria-label="${escapeHtml(ariaLabel)}">${options
    .map(
      (option) => `<label class="choice-card is-${escapeHtml(option.value)} ${disabled ? "is-disabled" : ""}"><input id="${escapeHtml(`${idPrefix}-${option.value}`)}" type="radio" name="${escapeHtml(name)}" value="${escapeHtml(option.value)}" ${option.value === selectedValue ? "checked" : ""} ${disabled ? "disabled" : ""} /><span class="choice-card-icon">${icon(option.icon, 15)}</span><span class="choice-card-copy"><strong>${escapeHtml(option.label)}</strong><small>${escapeHtml(option.description)}</small></span><span class="choice-card-check">${icon("check", 12)}</span></label>`,
    )
    .join("")}</div>`;
}

function renderAssignmentField(asset, ownershipType = "company", selectedIds = null) {
  if (ownershipType === "personal") return "";
  const currentIds = selectedIds || getAssetAssigneeIds(asset);
  if (!hasPermission("manageAllocation")) {
    return `<label>公司资产使用人</label><div class="allocation-readonly"><span class="asset-scope">${currentIds.length ? "已调配" : "公司公共"}</span><strong>${escapeHtml(currentIds.length ? getAssetAssigneeNames({ ...asset, assigneeIds: currentIds }).join("、") : "公司公共资源")}</strong></div><p class="field-help">子账号不能在编辑表单中调配资产；可在资源调配中申请或归还自己名下的公司资产。</p>`;
  }
  const members = getAssignableMembers();
  const knownIds = new Set(members.map((member) => member.id));
  const legacyMembers = currentIds.filter((id) => !knownIds.has(id)).map((id) => ({ id, name: getMemberName(id, "未知成员"), role: "member" }));
  const options = [...members, ...legacyMembers];
  const optionMarkup = options.length
    ? options
        .map((member) => {
          const memberName = String(member.name || "未知成员").trim();
          const memberMark = memberName.replace(/\s+/g, "").slice(-2) || "成员";
          const roleLabel = member.role === "owner" ? "主账号" : "子账号";
          const searchText = `${memberName} ${roleLabel}`.toLowerCase();
          return `<label class="member-option" data-member-option data-member-search-text="${escapeHtml(searchText)}"><input type="checkbox" name="assigneeId" value="${escapeHtml(member.id)}" ${currentIds.includes(member.id) ? "checked" : ""} /><span class="member-avatar" aria-hidden="true">${escapeHtml(memberMark)}</span><span class="member-copy"><strong>${escapeHtml(memberName)}</strong><small>${roleLabel}</small></span><span class="member-checkmark" aria-hidden="true">${icon("check", 12)}</span></label>`;
        })
        .join("")
    : `<div class="assignment-empty">${icon("users", 15)}<span>宿主尚未返回员工列表，保存后默认进入公司公共资源。</span></div>`;
  const searchMarkup = options.length
    ? `<label class="member-search"><span class="sr-only">搜索公司资产使用人</span>${icon("search", 13)}<input type="search" data-member-search placeholder="搜索员工姓名或账号" autocomplete="off" spellcheck="false" /></label>`
    : "";
  const emptySearchMarkup = options.length ? `<div class="member-search-empty" data-member-search-empty hidden>${icon("users", 14)}<span>没有找到匹配的员工</span></div>` : "";
  return `<div class="assignment-heading"><label>公司资产使用人 <span>可多选</span></label><div class="assignment-heading-actions">${searchMarkup}<span class="assignment-count" data-member-search-result>可选 ${options.length} 人</span></div></div><div class="member-checklist">${optionMarkup}</div>${emptySearchMarkup}<p class="field-help assignment-help">${icon("info", 13)}<span>不勾选任何人 = 公司公共资源；勾选多人 = 共享使用。只有公司资产可以调配。</span></p>`;
}

function openAssetModal(assetId = "") {
  closeModal();
  const asset = state.assets.find((item) => item.id === assetId);
  activeDraft = { editingId: asset?.id || "", files: [], previewUrls: [], sourceAsset: asset || null };
  const editing = Boolean(asset);
  const ownershipType = getAssetOwnershipType(asset);
  const content = `
    <div class="modal-header"><div><span class="eyebrow">${editing ? "Edit asset" : "New asset"}</span><h2>${editing ? "编辑实物资产" : "新增实物资产"}</h2><p>${editing ? "更新基础信息会留下新的更新日志。" : "先记录基础信息，再持续补充不可删除的物品日志。"}</p></div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button></div>
    <form id="asset-form">
      <div class="form-grid">
        <div class="field is-wide"><label for="asset-name">实物名称<span>*</span></label><input id="asset-name" name="name" required maxlength="120" value="${escapeHtml(valueOfAsset(asset, "name"))}" placeholder="例如：MacBook Pro 14" /></div>
        <div class="field"><label for="asset-category">资产分类</label><input id="asset-category" name="category" maxlength="60" value="${escapeHtml(valueOfAsset(asset, "category"))}" placeholder="例如：办公设备" /></div>
        <div class="field choice-field"><span class="field-label" id="asset-status-label">物品状态</span>${renderChoiceGroup({ name: "status", selected: valueOfAsset(asset, "status", "active"), options: ASSET_STATUS_OPTIONS, idPrefix: "asset-status", ariaLabel: "物品状态" })}</div>
        <div class="field choice-field"><span class="field-label" id="asset-ownership-label">产权归属</span>${renderChoiceGroup({ name: "ownershipType", selected: ownershipType, options: OWNERSHIP_OPTIONS, idPrefix: "asset-ownership", ariaLabel: "产权归属", disabled: editing })}${editing ? `<p class="field-help">资产归属类型创建后保持不变；主账号也不能调配个人资产。</p>` : ""}</div>
        <div class="field"><label for="asset-purchase-date">购入时间</label><input id="asset-purchase-date" name="purchaseDate" type="date" value="${escapeHtml(valueOfAsset(asset, "purchaseDate"))}" /></div>
        <div class="field"><label for="asset-exit-date">退出时间</label><input id="asset-exit-date" name="exitDate" type="date" value="${escapeHtml(valueOfAsset(asset, "exitDate"))}" /></div>
        <div class="field"><label for="asset-value">物品价值（人民币）</label><input id="asset-value" name="value" type="number" min="0" step="0.01" value="${escapeHtml(valueOfAsset(asset, "value"))}" placeholder="0.00" /></div>
        <div class="field"><label for="asset-location">存放位置</label><input id="asset-location" name="location" maxlength="120" value="${escapeHtml(valueOfAsset(asset, "location"))}" placeholder="例如：A 区 · 3 层 · 03 号柜" /></div>
        <div class="field"><label for="asset-custodian">保管人备注</label><input id="asset-custodian" name="custodian" maxlength="80" value="${escapeHtml(valueOfAsset(asset, "custodian", getAssetAssigneeNames(asset).join("、")))}" placeholder="例如：机房值班组" /></div>
        <div class="field is-wide" id="asset-allocation-field" ${ownershipType === "personal" ? "hidden" : ""}>${renderAssignmentField(asset, ownershipType)}</div>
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

function syncAssignmentField() {
  const field = document.querySelector("#asset-allocation-field");
  const ownershipInput = document.querySelector('input[name="ownershipType"]:checked');
  if (!field || !ownershipInput) return;
  const selectedIds = Array.from(document.querySelectorAll('input[name="assigneeId"]:checked')).map((input) => input.value);
  field.hidden = ownershipInput.value === "personal";
  field.innerHTML = renderAssignmentField(activeDraft?.sourceAsset, ownershipInput.value, selectedIds);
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

function setRadioChoice(name, value) {
  const input = [...document.querySelectorAll(`input[name="${name}"]`)].find((item) => item.value === value && !item.disabled);
  if (!input) return false;
  input.checked = true;
  return true;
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
      if (key === "status") {
        if (!setRadioChoice("status", String(fields[key]))) return;
        filled += 1;
        return;
      }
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
  const ownershipType = existing ? getAssetOwnershipType(existing) : String(formData.get("ownershipType") || "company") === "personal" ? "personal" : "company";
  const selectedAssigneeIds = formData.getAll("assigneeId").map((value) => String(value).trim()).filter(Boolean);
  const assigneeIds = ownershipType === "personal" ? [] : hasPermission("manageAllocation") ? [...new Set(selectedAssigneeIds)] : getAssetAssigneeIds(existing);
  const assigneeNames = assigneeIds.map((memberId) => getMemberName(memberId, "未知成员"));
  const ownerId = ownershipType === "personal" ? existing?.ownerId || getActorId() : null;
  const ownerName = ownershipType === "personal" ? existing?.ownerName || getActorName() : "";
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
    const nextAsset = normalizeAsset({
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
      ownershipType,
      ownerId,
      ownerName,
      assigneeIds,
      assigneeNames,
      certificateUrl,
      notes: String(formData.get("notes") || "").trim().slice(0, 1000),
      attachments,
      logs,
      createdAt: existing?.createdAt || timestamp,
      updatedAt: timestamp,
    });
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

function buildAllocationChange(asset, assigneeIds, logContent) {
  const nextIds = [...new Set(assigneeIds.map((id) => String(id).trim()).filter(Boolean))];
  const nextNames = nextIds.map((memberId) => getMemberName(memberId, "未知成员"));
  return normalizeAsset({
    ...asset,
    assigneeIds: nextIds,
    assigneeNames: nextNames,
    custodian: nextNames.join("、"),
    updatedAt: nowIso(),
    allocationUpdatedAt: nowIso(),
    allocationUpdatedBy: getActorId(),
    logs: [
      ...(Array.isArray(asset.logs) ? asset.logs : []),
      { id: uid("log"), type: "usage", content: logContent, operator: getCurrentOperator(), createdAt: nowIso() },
    ],
  });
}

async function settleAllocationRequests(assetId, assigneeIds) {
  const targetIds = new Set(assigneeIds);
  const pending = state.requests.filter((request) => request.assetId === assetId && request.status === "pending" && targetIds.has(request.requesterId));
  for (const request of pending) {
    const nextRequest = normalizeRequest({
      ...request,
      status: "approved",
      reviewedAt: nowIso(),
      reviewerId: getActorId(),
      reviewerName: getActorName(),
    });
    await repository.putAllocationRequest(nextRequest);
    state.requests = state.requests.map((item) => (item.id === nextRequest.id ? nextRequest : item));
  }
}

function openAllocationModal(assetId) {
  const asset = state.assets.find((item) => item.id === assetId);
  if (!asset || !canManageAllocation(asset)) {
    showToast("只有主账号可以调整公司资产使用人。", "error");
    return;
  }
  closeModal();
  const ids = getAssetAssigneeIds(asset);
  const content = `
    <div class="modal-header"><div><span class="eyebrow">Allocation control</span><h2>调整资产使用人</h2><p>${escapeHtml(asset.name)} · ${escapeHtml(getAssetAllocationDetail(asset))}</p></div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button></div>
    <form id="allocation-form" data-asset-id="${escapeHtml(asset.id)}">
      <div class="allocation-modal-note">${icon("shield", 15)} 只有公司资产可以调配。取消全部勾选会将资产放回公司公共资源；勾选多人表示共享使用。</div>
      <div class="field" id="allocation-modal-field">${renderAssignmentField(asset, "company", ids)}</div>
      <div class="modal-actions"><span class="form-message" id="allocation-form-message"></span><div class="modal-actions-right"><button class="secondary-button" type="button" data-action="close-modal">取消</button><button class="primary-button" type="submit">保存调配 ${icon("check", 14)}</button></div></div>
    </form>`;
  modalMarkup(content, true);
}

async function saveAllocation(event) {
  event.preventDefault();
  const form = event.target;
  const asset = state.assets.find((item) => item.id === form.dataset.assetId);
  if (!asset || !canManageAllocation(asset)) {
    setFormMessage("allocation-form-message", "当前账号没有调整这件资产的权限。", "error");
    return;
  }
  const selectedIds = [...new Set(formDataValues(form, "assigneeId"))];
  const allowedIds = new Set([...getAssignableMembers().map((member) => member.id), ...getAssetAssigneeIds(asset)]);
  if (selectedIds.some((id) => !allowedIds.has(id))) {
    setFormMessage("allocation-form-message", "使用人列表中包含当前宿主未返回的成员。", "error");
    return;
  }
  try {
    await authorizeHost("manageAllocation", asset, { targetUserIds: selectedIds });
    const names = selectedIds.map((memberId) => getMemberName(memberId, "未知成员"));
    const allocationText = names.length ? `主账号将资产调配给：${names.join("、")}` : "主账号将资产归还公司公共资源";
    const nextAsset = buildAllocationChange(asset, selectedIds, allocationText);
    await repository.putAsset(nextAsset);
    state.assets = state.assets.map((item) => (item.id === asset.id ? nextAsset : item));
    await settleAllocationRequests(asset.id, selectedIds);
    closeModal();
    render();
    showToast(names.length ? `已分配给 ${names.join("、")}` : "资产已归还公司公共资源");
  } catch (error) {
    setFormMessage("allocation-form-message", `调配失败：${error.message || "本地存储异常"}`, "error");
  }
}

function formDataValues(form, name) {
  return new FormData(form).getAll(name).map((value) => String(value).trim()).filter(Boolean);
}

async function returnAllocation(assetId) {
  const asset = state.assets.find((item) => item.id === assetId);
  if (!asset || !canReturnAllocation(asset)) {
    showToast("只能归还自己名下的公司资产。", "error");
    return;
  }
  const nextIds = getAssetAssigneeIds(asset).filter((id) => id !== getActorId());
  try {
    await authorizeHost("returnOwnCompany", asset, { targetUserIds: nextIds });
    const nextAsset = buildAllocationChange(asset, nextIds, nextIds.length ? `${getActorName()}退出共享，当前使用人：${getAssetAssigneeNames({ ...asset, assigneeIds: nextIds }).join("、")}` : `${getActorName()}将资产归还公司公共资源`);
    await repository.putAsset(nextAsset);
    state.assets = state.assets.map((item) => (item.id === asset.id ? nextAsset : item));
    closeModal();
    render();
    showToast(nextIds.length ? "已退出共享，资产仍由其他员工使用" : "已归还公司公共资源");
  } catch (error) {
    showToast(`归还失败：${error.message || "宿主权限或本地存储异常"}`, "error");
  }
}

async function requestAllocation(assetId) {
  const asset = state.assets.find((item) => item.id === assetId);
  if (!asset || !canRequestAllocation(asset)) {
    showToast("当前资产不可申请，或你已经提交过申请。", "error");
    return;
  }
  try {
    await authorizeHost("requestAllocation", asset, { targetUserIds: [getActorId()] });
    const request = normalizeRequest({
      id: uid("request"),
      assetId: asset.id,
      assetName: asset.name,
      requesterId: getActorId(),
      requesterName: getActorName(),
      status: "pending",
      note: "申请使用公司公共资源",
      createdAt: nowIso(),
    });
    await repository.putAllocationRequest(request);
    state.requests = [...state.requests, request];
    closeModal();
    render();
    showToast("申请已提交，等待主账号审批");
  } catch (error) {
    showToast(`申请失败：${error.message || "宿主权限或本地存储异常"}`, "error");
  }
}

async function reviewAllocationRequest(requestId, decision) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request || !hasPermission("approveRequests") || request.status !== "pending") {
    showToast("当前账号没有处理这条申请的权限。", "error");
    return;
  }
  const asset = state.assets.find((item) => item.id === request.assetId);
  if (decision === "approve" && (!asset || !isCompanyAsset(asset))) {
    showToast("原资产已不存在或不是公司资产，无法同意申请。", "error");
    return;
  }
  try {
    if (asset) await authorizeHost(`${decision}AllocationRequest`, asset, { requestId, targetUserIds: decision === "approve" ? [...new Set([...getAssetAssigneeIds(asset), request.requesterId])] : [] });
    if (decision === "approve") {
      const nextIds = [...new Set([...getAssetAssigneeIds(asset), request.requesterId])];
      const nextAsset = buildAllocationChange(asset, nextIds, `主账号同意 ${request.requesterName} 使用资产${nextIds.length > 1 ? "，现为共享使用" : ""}`);
      await repository.putAsset(nextAsset);
      state.assets = state.assets.map((item) => (item.id === asset.id ? nextAsset : item));
    }
    const nextRequest = normalizeRequest({ ...request, status: decision === "approve" ? "approved" : "rejected", reviewedAt: nowIso(), reviewerId: getActorId(), reviewerName: getActorName() });
    await repository.putAllocationRequest(nextRequest);
    state.requests = state.requests.map((item) => (item.id === nextRequest.id ? nextRequest : item));
    render();
    showToast(decision === "approve" ? `已同意 ${request.requesterName} 使用 ${request.assetName}` : `已拒绝 ${request.requesterName} 的申请`);
  } catch (error) {
    showToast(`处理申请失败：${error.message || "宿主权限或本地存储异常"}`, "error");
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
  if (!asset || !canViewAsset(asset)) {
    showToast("当前账号无权查看这件资产。", "error");
    return;
  }
  const content = `
    <div class="modal-header"><div><span class="eyebrow">Asset detail</span><h2>${escapeHtml(asset.name)}</h2><p>${escapeHtml(asset.category || "未分类")} · 最后更新 ${formatDateTime(asset.updatedAt || asset.createdAt)}</p></div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭">${icon("close", 16)}</button></div>
    <div class="detail-summary"><div class="detail-stat"><div class="detail-stat-label">当前状态</div><div class="detail-stat-value">${statusBadge(asset.status)}</div></div><div class="detail-stat"><div class="detail-stat-label">物品价值</div><div class="detail-stat-value">${formatMoney(asset.value)}</div></div><div class="detail-stat"><div class="detail-stat-label">购入时间</div><div class="detail-stat-value">${formatDate(asset.purchaseDate)}</div></div><div class="detail-stat"><div class="detail-stat-label">退出时间</div><div class="detail-stat-value">${formatDate(asset.exitDate)}</div></div></div>
    <div class="detail-allocation"><div><span class="eyebrow">Ownership</span><strong>${escapeHtml(getAssetAllocationLabel(asset))}</strong><p>${escapeHtml(getAssetAllocationDetail(asset))}</p></div><div class="detail-allocation-actions">${renderAllocationActions(asset)}</div></div>
    <div class="detail-body-grid"><section class="detail-section"><h3>资产信息</h3><p>${icon("mapPin", 12)} ${escapeHtml(asset.location || "未设置存放位置")}</p><p>${icon("user", 12)} ${escapeHtml(asset.custodian || "暂无保管备注")}</p><p>${escapeHtml(asset.notes || "暂无备注")}</p><div class="modal-divider"></div><h3>关联凭证</h3>${renderAttachmentRows(asset)}</section><section class="detail-section"><div class="detail-topline"><h3>物品日志</h3><span class="mini-pill">${icon("shield", 12)} 只增不删</span></div>${renderLogs(asset)}<form class="log-form" id="log-form" data-asset-id="${escapeHtml(asset.id)}"><div class="log-form-row"><select name="type" aria-label="日志类型"><option value="maintenance">维修保养</option><option value="usage">使用记录</option><option value="purchase">购入记录</option><option value="exit">退出记录</option><option value="other">其他日志</option></select><input name="content" required maxlength="500" placeholder="写下本次维修、保养或使用信息" /><button class="small-button is-primary" type="submit">追加 ${icon("plus", 12)}</button></div><input name="cost" type="number" min="0" step="0.01" placeholder="本次费用（可选）" /></form></section></div>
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

function closeFilterMenu(menu) {
  menu.classList.remove("is-open");
  menu.querySelector("[data-filter-trigger]")?.setAttribute("aria-expanded", "false");
  menu.querySelector(".status-filter-menu")?.setAttribute("hidden", "");
}

function closeFilterMenus() {
  document.querySelectorAll(".status-filter.is-open").forEach(closeFilterMenu);
}

function toggleFilterMenu(trigger) {
  const menu = trigger.closest(".status-filter");
  const list = menu?.querySelector(".status-filter-menu");
  if (!menu || !list) return;
  const shouldOpen = !menu.classList.contains("is-open");
  closeFilterMenus();
  closeMetricPopover();
  if (!shouldOpen) return;
  menu.classList.add("is-open");
  trigger.setAttribute("aria-expanded", "true");
  list.removeAttribute("hidden");
}

function focusFilterOption(trigger, offset = 0) {
  const menu = trigger.closest(".status-filter");
  const options = [...(menu?.querySelectorAll("[data-filter-option]") || [])];
  if (!options.length) return;
  const currentIndex = Math.max(0, options.findIndex((option) => option.getAttribute("aria-selected") === "true"));
  const nextIndex = (currentIndex + offset + options.length) % options.length;
  options[nextIndex].focus();
}

function selectFilterOption(key, value) {
  const options = FILTER_OPTIONS[key];
  if (!options || !Object.prototype.hasOwnProperty.call(state, key) || !options.some((option) => option.value === value)) return;
  closeFilterMenus();
  state[key] = value;
  render();
}

function clearFilter() {
  state.search = "";
  state.filterStatus = "all";
  render();
}

function clearAllocationFilter() {
  state.allocationSearch = "";
  state.allocationStatus = "all";
  state.allocationScope = "all";
  render();
}

function handleAppClick(event) {
  const filterOption = event.target.closest("[data-filter-option]");
  if (filterOption) {
    event.preventDefault();
    selectFilterOption(filterOption.dataset.filterKey, filterOption.dataset.filterOption);
    return;
  }
  const filterTrigger = event.target.closest("[data-filter-trigger]");
  if (filterTrigger) {
    event.preventDefault();
    toggleFilterMenu(filterTrigger);
    return;
  }
  const metricTarget = event.target.closest("[data-metric-key]");
  if (metricTarget) {
    event.preventDefault();
    toggleMetricPopover(metricTarget);
    return;
  }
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
  if (["manage-allocation", "return-allocation", "request-allocation", "approve-request", "reject-request"].includes(action)) {
    event.stopPropagation();
    if (action === "manage-allocation") openAllocationModal(actionTarget.dataset.assetId);
    if (action === "return-allocation") returnAllocation(actionTarget.dataset.assetId);
    if (action === "request-allocation") requestAllocation(actionTarget.dataset.assetId);
    if (action === "approve-request") reviewAllocationRequest(actionTarget.dataset.requestId, "approve");
    if (action === "reject-request") reviewAllocationRequest(actionTarget.dataset.requestId, "reject");
    return;
  }
  if (action === "add-asset") openAssetModal();
  if (action === "view-asset") openDetailModal(actionTarget.dataset.assetId);
  if (action === "edit-asset") {
    closeModal();
    window.setTimeout(() => openAssetModal(actionTarget.dataset.assetId), 370);
  }
  if (action === "clear-filter") clearFilter();
  if (action === "clear-allocation-filter") clearAllocationFilter();
  if (action === "refresh-online") refreshOnline();
  if (action === "focus-online-config") document.querySelector("#knowledge-entry-url, #files-entry-url")?.focus();
}

function handleDocumentClick(event) {
  if (!event.target.closest(".status-filter.is-open")) closeFilterMenus();
  if (!event.target.closest(".metric-bezel.is-open")) closeMetricPopover();
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "close-modal") closeModal();
  if (action === "run-ai") runAiExtraction();
  if (action === "open-attachment") openAttachment(target.dataset.assetId, target.dataset.attachmentId);
  if (action === "manage-allocation") openAllocationModal(target.dataset.assetId);
  if (action === "return-allocation") returnAllocation(target.dataset.assetId);
  if (action === "request-allocation") requestAllocation(target.dataset.assetId);
  if (action === "approve-request") reviewAllocationRequest(target.dataset.requestId, "approve");
  if (action === "reject-request") reviewAllocationRequest(target.dataset.requestId, "reject");
  if (action === "edit-asset") {
    closeModal();
    window.setTimeout(() => openAssetModal(target.dataset.assetId), 370);
  }
}

function handleChange(event) {
  if (event.target.id === "asset-files") {
    const selected = Array.from(event.target.files || []);
    activeDraft.files = selected;
    renderDraftPreviews();
  }
  if (event.target.matches('input[name="ownershipType"]')) syncAssignmentField();
}

function filterMemberOptions(input) {
  const field = input.closest(".field");
  const options = [...(field?.querySelectorAll("[data-member-option]") || [])];
  const query = String(input.value || "").trim().toLowerCase();
  let visibleCount = 0;
  options.forEach((option) => {
    const matches = !query || option.dataset.memberSearchText.includes(query);
    option.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  const result = field?.querySelector("[data-member-search-result]");
  if (result) result.textContent = query ? `${visibleCount} / ${options.length} 人` : `可选 ${options.length} 人`;
  const empty = field?.querySelector("[data-member-search-empty]");
  if (empty) empty.hidden = visibleCount > 0;
}

function handleInput(event) {
  if (event.target.matches("[data-member-search]")) filterMemberOptions(event.target);
}

function handleSubmit(event) {
  if (event.target.id === "asset-search-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    state.search = String(formData.get("search") || "").trim();
    state.view = "offline";
    render();
  }
  if (event.target.id === "allocation-search-form") {
    event.preventDefault();
    const formData = new FormData(event.target);
    state.allocationSearch = String(formData.get("search") || "").trim();
    state.view = "allocation";
    render();
  }
  if (event.target.id === "online-config-form") saveOnlineConfig(event);
  if (event.target.id === "asset-form") saveAsset(event);
  if (event.target.id === "allocation-form") saveAllocation(event);
  if (event.target.id === "log-form") addLog(event);
}

function handleKeydown(event) {
  if (event.key === "Escape" && document.querySelector(".modal-backdrop")) closeModal();
  if (event.key === "Escape") closeMetricPopover();
  const filterTrigger = event.target.closest?.("[data-filter-trigger]");
  if (filterTrigger && ["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) {
    event.preventDefault();
    const wasOpen = filterTrigger.closest(".status-filter")?.classList.contains("is-open");
    toggleFilterMenu(filterTrigger);
    if (!wasOpen && filterTrigger.closest(".status-filter")?.classList.contains("is-open")) {
      focusFilterOption(filterTrigger, event.key === "ArrowUp" ? -1 : 0);
    }
    return;
  }
  const filterOption = event.target.closest?.("[data-filter-option]");
  if (filterOption) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectFilterOption(filterOption.dataset.filterKey, filterOption.dataset.filterOption);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const options = [...filterOption.closest(".status-filter")?.querySelectorAll("[data-filter-option]") || []];
      const index = options.indexOf(filterOption);
      const nextIndex = (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
      options[nextIndex]?.focus();
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      const trigger = filterOption.closest(".status-filter")?.querySelector("[data-filter-trigger]");
      closeFilterMenus();
      trigger?.focus();
      return;
    }
  }
  const metricTarget = event.target.closest?.("[data-metric-key]");
  if (metricTarget && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    toggleMetricPopover(metricTarget);
    return;
  }
  const card = event.target.closest?.('[data-action="view-asset"]');
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openDetailModal(card.dataset.assetId);
  }
}

async function boot() {
  repository = new LocalRepository();
  try {
    const access = await loadAccessContext();
    state.access = access.context;
    state.accessSource = access.source;
    state.assets = (await repository.listAssets()).map(normalizeAsset);
    state.requests = (await repository.listAllocationRequests()).map(normalizeRequest);
    state.online = mergeStoredOnline(await repository.getSetting("online"));
  } catch (error) {
    state.assets = [];
    state.requests = [];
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
document.addEventListener("input", handleInput);
document.addEventListener("submit", handleSubmit);
document.addEventListener("keydown", handleKeydown);

window.assetLedgerApp = {
  refreshOnline,
  openAsset: openAssetModal,
  getState: () => ({
    access: cloneAccess(state.access),
    assets: getVisibleAssets().map((asset) => ({ ...asset, logs: [...(asset.logs || [])], attachments: [...(asset.attachments || [])] })),
    requests: state.requests.filter((request) => hasPermission("approveRequests") || request.requesterId === getActorId()).map((request) => ({ ...request })),
    online: cloneOnline(state.online),
  }),
};

boot();
