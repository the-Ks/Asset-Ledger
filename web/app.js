const STORAGE_KEY = "asset-ledger-web-local-assets-v1";
const ROLE_KEY = "asset-ledger-web-local-role-v1";
const WARNING_KEY = "asset-ledger-web-local-warning-dismissed-v1";

const TYPE_LABELS = {
  physical: "实物资产",
  digital: "数字资产",
  "software-license": "软件授权",
  vehicle: "车辆",
  equipment: "设备",
};

const STATUS_LABELS = {
  "in-use": "使用中",
  maintenance: "维修中",
  retired: "已退出",
};

const ROLE_LABELS = {
  "super-admin": "超级管理员",
  "senior-admin": "高级管理员",
  employee: "员工",
};

const VIEW_TITLES = {
  overview: "组织资产工作台",
  assets: "资产台账",
  finance: "采购与财务",
  audit: "审计与设置",
};

const state = {
  assets: loadAssets(),
  role: loadRole(),
  storageMode: "browser-fallback",
  view: "overview",
  query: "",
  type: "all",
  status: "all",
  editingId: null,
};

const apiState = {
  connected: false,
  connecting: true,
  writeToken: "",
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadAssets() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeAsset).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function loadRole() {
  try {
    const role = window.localStorage.getItem(ROLE_KEY);
    return typeof role === "string" && Object.hasOwn(ROLE_LABELS, role) ? role : "super-admin";
  } catch {
    return "super-admin";
  }
}

function normalizeAsset(value) {
  if (!value || typeof value !== "object") return null;
  const numberValue = Number(value.value);
  return {
    id: stringValue(value.id, createId()),
    name: stringValue(value.name, "未命名资产").slice(0, 80),
    type: typeof value.type === "string" && Object.hasOwn(TYPE_LABELS, value.type) ? value.type : "physical",
    status: typeof value.status === "string" && Object.hasOwn(STATUS_LABELS, value.status) ? value.status : "in-use",
    acquisitionDate: stringValue(value.acquisitionDate, "").slice(0, 10),
    value: Number.isFinite(numberValue) && numberValue >= 0 ? numberValue : 0,
    custodian: stringValue(value.custodian, "").slice(0, 40),
    location: stringValue(value.location, "").slice(0, 80),
    notes: stringValue(value.notes, "").slice(0, 240),
    createdAt: stringValue(value.createdAt, new Date().toISOString()),
    updatedAt: stringValue(value.updatedAt, new Date().toISOString()),
    demo: value.demo === true,
  };
}

function stringValue(value, fallback) {
  return typeof value === "string" ? value : fallback;
}

function persistAssets() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.assets));
    return true;
  } catch {
    showToast("当前浏览器无法写入本地存储，记录未保存。", true);
    return false;
  }
}

async function requestJson(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (apiState.writeToken) {
    headers.set("X-Local-Dev-Token", apiState.writeToken);
    headers.set("X-Local-Role", state.role);
  }
  if (options.body && !headers.has("content-type")) headers.set("content-type", "application/json");
  const response = await fetch(path, { ...options, headers });
  let body = {};
  try { body = await response.json(); } catch { /* non-JSON error response */ }
  if (!response.ok) throw new Error(body.error || `请求失败（${response.status}）`);
  return body;
}

async function connectLocalApi() {
  const browserAssetCount = state.assets.length;
  try {
    const session = await requestJson("/api/session");
    apiState.writeToken = typeof session.writeToken === "string" ? session.writeToken : "";
    const result = await requestJson("/api/assets");
    state.assets = Array.isArray(result.assets) ? result.assets.map(normalizeAsset).filter(Boolean) : [];
    apiState.connected = true;
    apiState.connecting = false;
    state.storageMode = "server";
    updateStorageCopy();
    render();
    if (browserAssetCount > 0 && state.assets.length === 0) {
      showToast("已连接本机服务端；旧浏览器记录未自动迁移。", false);
    } else {
      showToast("已连接本机服务端存储。", false);
    }
  } catch {
    apiState.connected = false;
    apiState.connecting = false;
    apiState.writeToken = "";
    state.storageMode = "browser-fallback";
    updateStorageCopy();
    render();
    if (window.location.protocol !== "file:") showToast("本机服务端未连接，当前使用浏览器降级存储。", true);
  }
}

function updateStorageCopy() {
  const isServer = state.storageMode === "server";
  $("[data-environment-storage]").textContent = isServer ? "本机服务端文件存储" : "浏览器降级存储（服务端未连接）";
  $("[data-storage-note]").textContent = isServer ? "本机服务端文件存储 · 不同步云端" : "本地浏览器存储 · 服务端未连接";
  const warning = $("[data-local-warning-copy]");
  warning.replaceChildren();
  const label = document.createElement("strong");
  label.textContent = "本地开发切片：";
  warning.append(label, document.createTextNode(isServer
    ? "数据保存在本机服务端文件，尚未接入正式认证和财务规则。"
    : "本机服务端不可用，当前数据只在浏览器，尚未接入正式认证和财务规则。"));
}

function createId() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID().slice(0, 6).toUpperCase()
    : String(Date.now()).slice(-6);
  return `AST-${date}-${suffix}`;
}

function formatAmount(value) {
  return Number(value || 0).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || "") ? value.replaceAll("-", ".") : "未填写日期";
}

function initials(name) {
  return (name || "资产").trim().slice(0, 2).toUpperCase();
}

function filteredAssets() {
  const query = state.query.trim().toLowerCase();
  return state.assets
    .filter((asset) => state.type === "all" || asset.type === state.type)
    .filter((asset) => state.status === "all" || asset.status === state.status)
    .filter((asset) => {
      if (!query) return true;
      return [asset.id, asset.name, asset.custodian, asset.location, asset.notes]
        .some((field) => field.toLowerCase().includes(query));
    })
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

function render() {
  renderNavigation();
  renderStats();
  renderAssets();
  syncRoleUI();
}

function renderNavigation() {
  $$("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.view);
  });
  $("[data-page-title]").textContent = VIEW_TITLES[state.view];
  $("[data-nav-asset-count]").textContent = String(state.assets.length);
}

function renderStats() {
  const total = state.assets.length;
  const value = state.assets.reduce((sum, asset) => sum + asset.value, 0);
  const active = state.assets.filter((asset) => asset.status === "in-use").length;
  $("[data-stat-total]").textContent = String(total);
  $("[data-stat-value]").textContent = formatAmount(value);
  $("[data-stat-active]").textContent = String(active);
}

function renderAssets() {
  const rows = $("[data-asset-rows]");
  const emptyState = $("[data-empty-state]");
  const tableWrap = $(".table-wrap");
  const visibleAssets = filteredAssets();
  rows.replaceChildren(...visibleAssets.map(createAssetRow));
  const hasVisibleRows = visibleAssets.length > 0;
  emptyState.hidden = hasVisibleRows;
  tableWrap.hidden = !hasVisibleRows;
  $("[data-table-summary]").textContent = `${visibleAssets.length} 条记录${visibleAssets.length !== state.assets.length ? ` / 共 ${state.assets.length} 条` : ""}`;
}

function createAssetRow(asset) {
  const row = document.createElement("tr");
  const assetCell = document.createElement("td");
  const assetWrap = document.createElement("div");
  assetWrap.className = "asset-cell";
  const avatar = document.createElement("span");
  avatar.className = "asset-avatar";
  avatar.textContent = initials(asset.name);
  const assetText = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = asset.name;
  const id = document.createElement("span");
  id.textContent = `${asset.id}${asset.demo ? " · 演示记录" : ""}`;
  assetText.append(name, id);
  assetWrap.append(avatar, assetText);
  assetCell.append(assetWrap);

  const typeCell = document.createElement("td");
  typeCell.className = "type-label";
  typeCell.textContent = TYPE_LABELS[asset.type];

  const ownerCell = document.createElement("td");
  const owner = document.createElement("strong");
  owner.textContent = asset.custodian || "未分配";
  const location = document.createElement("span");
  location.className = "sub-cell";
  location.textContent = asset.location || "位置未填写";
  ownerCell.append(owner, location);

  const statusCell = document.createElement("td");
  const status = document.createElement("span");
  status.className = `status-pill${asset.status === "maintenance" ? " is-maintenance" : ""}${asset.status === "retired" ? " is-retired" : ""}`;
  status.textContent = STATUS_LABELS[asset.status];
  statusCell.append(status);

  const valueCell = document.createElement("td");
  const value = document.createElement("strong");
  value.textContent = formatAmount(asset.value);
  valueCell.append(value);

  const actionCell = document.createElement("td");
  const action = document.createElement("button");
  action.type = "button";
  action.className = "row-action";
  action.dataset.editAsset = asset.id;
  action.textContent = "编辑";
  actionCell.append(action);

  row.append(assetCell, typeCell, ownerCell, statusCell, valueCell, actionCell);
  return row;
}

function setView(view) {
  if (!VIEW_TITLES[view]) return;
  state.view = view;
  $$('[data-view-panel]').forEach((panel) => {
    const isCurrent = panel.dataset.viewPanel === view;
    panel.hidden = !isCurrent;
    panel.classList.toggle("is-visible", isCurrent);
  });
  renderNavigation();
  $(".sidebar")?.classList.remove("is-open");
}

function syncRoleUI() {
  const isEmployee = state.role === "employee";
  const isConnecting = apiState.connecting;
  const roleSelect = $("[data-role-select]");
  if (roleSelect && roleSelect.value !== state.role) roleSelect.value = state.role;
  $$('[data-open-asset-form]').forEach((button) => {
    button.disabled = isEmployee || isConnecting;
    button.title = isConnecting ? "正在连接本机服务端" : isEmployee ? "本地测试身份为员工，当前切片不开放直接建账" : "新增资产";
  });
}

function readForm(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const rawValue = String(data.get("value") || "").trim();
  const value = rawValue === "" ? 0 : Number(rawValue);
  if (!name) return { error: "请填写资产名称。" };
  if (!Number.isFinite(value) || value < 0) return { error: "资产原值必须是大于或等于 0 的数字。" };
  return {
    value: {
      name,
      type: String(data.get("type") || "physical"),
      status: String(data.get("status") || "in-use"),
      acquisitionDate: String(data.get("acquisitionDate") || ""),
      value,
      custodian: String(data.get("custodian") || "").trim(),
      location: String(data.get("location") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
    },
  };
}

function openAssetForm(asset = null) {
  if (apiState.connecting) {
    showToast("正在连接本机服务端，请稍候再保存资产。", true);
    return;
  }
  if (state.role === "employee") {
    showToast("当前本地测试身份为员工，暂不开放直接创建或编辑资产。", true);
    return;
  }
  const modal = $("[data-asset-modal]");
  const form = $("[data-asset-form]");
  state.editingId = asset?.id || null;
  form.reset();
  $("#asset-form-title").textContent = asset ? "编辑资产" : "新增资产";
  if (asset) {
    Object.entries(asset).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field && ["string", "number"].includes(typeof value)) field.value = value;
    });
  }
  modal.hidden = false;
  document.body.classList.add("modal-open");
  form.elements.namedItem("name")?.focus();
}

function closeAssetForm() {
  $("[data-asset-modal]").hidden = true;
  document.body.classList.remove("modal-open");
  state.editingId = null;
}

async function saveAsset(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const result = readForm(form);
  if (result.error) {
    showToast(result.error, true);
    form.elements.namedItem("name")?.focus();
    return;
  }
  const editingId = state.editingId;
  try {
    if (apiState.connected) {
      const endpoint = editingId ? `/api/assets/${encodeURIComponent(editingId)}` : "/api/assets";
      const resultFromServer = await requestJson(endpoint, {
        method: editingId ? "PUT" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(result.value),
      });
      const savedAsset = normalizeAsset(resultFromServer.asset);
      state.assets = editingId
        ? state.assets.map((asset) => asset.id === editingId ? savedAsset : asset)
        : [...state.assets, savedAsset];
      showToast(editingId ? "资产记录已写入本机服务端。" : "资产已写入本机服务端台账。", false);
    } else {
      const now = new Date().toISOString();
      state.assets = editingId
        ? state.assets.map((asset) => asset.id === editingId ? normalizeAsset({ ...asset, ...result.value, updatedAt: now }) : asset)
        : [...state.assets, normalizeAsset({ ...result.value, id: createId(), createdAt: now, updatedAt: now })];
      if (!persistAssets()) return;
      showToast(editingId ? "资产记录已更新到浏览器本地存储。" : "资产已加入浏览器本地台账。", false);
    }
  } catch (error) {
    showToast(error.message || "资产保存失败。", true);
    return;
  }
  closeAssetForm();
  render();
  setView("assets");
}

async function loadDemoAssets() {
  if (apiState.connecting) {
    showToast("正在连接本机服务端，请稍候再载入演示记录。", true);
    return;
  }
  if (state.role === "employee") {
    showToast("员工测试身份不能创建演示资产。", true);
    return;
  }
  if (state.assets.length > 0) {
    showToast("当前已有本地记录，没有覆盖现有数据。", true);
    return;
  }
  const now = new Date().toISOString();
  const demoPayloads = [
    { name: "设计工作站（演示）", type: "equipment", status: "in-use", acquisitionDate: "2026-01-18", value: 12800, custodian: "员工 A", location: "一楼工作区", notes: "本地演示记录，不来自 YAPP。", demo: true },
    { name: "协作软件席位（演示）", type: "software-license", status: "in-use", acquisitionDate: "2026-03-01", value: 3600, custodian: "高级管理员", location: "组织软件账户", notes: "等待软件授权摊销规则确认。", demo: true },
  ];
  try {
    if (apiState.connected) {
      const created = await Promise.all(demoPayloads.map((payload) => requestJson("/api/assets", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })));
      state.assets = created.map((item) => normalizeAsset(item.asset));
    } else {
      state.assets = demoPayloads.map((payload) => normalizeAsset({ ...payload, id: createId(), createdAt: now, updatedAt: now }));
      if (!persistAssets()) return;
    }
  } catch (error) {
    showToast(error.message || "演示记录载入失败。", true);
    return;
  }
  render();
  setView("assets");
  showToast(apiState.connected ? "已写入两条本机服务端演示记录，不涉及历史数据迁移。" : "已载入两条浏览器本地演示记录，不涉及历史数据迁移。", false);
}

function showToast(message, isError) {
  const region = $("[data-toast-region]");
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " is-error" : ""}`;
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function dismissWarning() {
  $(".local-warning").hidden = true;
  try { window.localStorage.setItem(WARNING_KEY, "true"); } catch { /* local-only convenience */ }
}

function bindEvents() {
  $$('[data-view]').forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
  $$('[data-open-asset-form]').forEach((button) => button.addEventListener("click", () => openAssetForm()));
  $$('[data-close-asset-form]').forEach((button) => button.addEventListener("click", closeAssetForm));
  $("[data-asset-form]").addEventListener("submit", saveAsset);
  $("[data-load-demo]").addEventListener("click", loadDemoAssets);
  $("[data-dismiss-warning]").addEventListener("click", dismissWarning);
  $("[data-role-select]").addEventListener("change", (event) => {
    state.role = event.target.value;
    try { window.localStorage.setItem(ROLE_KEY, state.role); } catch { /* local-only convenience */ }
    syncRoleUI();
    showToast(`已切换本地测试身份：${ROLE_LABELS[state.role]}。这不等于正式认证。`, false);
  });
  $("[data-asset-search]").addEventListener("input", (event) => { state.query = event.target.value; renderAssets(); });
  $("[data-type-filter]").addEventListener("change", (event) => { state.type = event.target.value; renderAssets(); });
  $("[data-status-filter]").addEventListener("change", (event) => { state.status = event.target.value; renderAssets(); });
  $("[data-asset-rows]").addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-asset]");
    if (!button) return;
    const asset = state.assets.find((item) => item.id === button.dataset.editAsset);
    if (asset) openAssetForm(asset);
  });
  $("[data-mobile-menu]").addEventListener("click", () => $(".sidebar").classList.toggle("is-open"));
  $("[data-asset-modal]").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeAssetForm(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeAssetForm(); });
}

function init() {
  bindEvents();
  try {
    if (window.localStorage.getItem(WARNING_KEY) === "true") $(".local-warning").hidden = true;
  } catch { /* local-only convenience */ }
  updateStorageCopy();
  render();
  void connectLocalApi();
}

init();
