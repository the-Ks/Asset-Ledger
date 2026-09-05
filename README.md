# 资产台账独立平台

资产台账正在从 Yostone-Al Desktop 的附属 Mini App 演进为单个组织内部使用的独立 Web 资产与财务管理平台。当前仓库中的 YAPP 实现只作为历史功能基线和领域参考，正式平台不保留 YAPP 兼容入口。

正式平台的定位、范围假设、架构方向和阶段计划见 [`docs/PLATFORM-DIRECTION.md`](docs/PLATFORM-DIRECTION.md)。

## 独立 Web 本地切片

当前已建立脱离 YAPP 的独立 Web 本地验收入口，默认只绑定 `127.0.0.1`，不需要云服务器：

```bash
npm run start:web
```

打开 `http://127.0.0.1:4174`。如端口被占用，可通过 `ASSET_LEDGER_PORT` 指定其他本地端口。本地切片支持总览、资产台账、筛选和新增/编辑资产；数据默认保存在被 Git 忽略的 `.local-data/assets.json`，服务端不可用时才降级到当前浏览器，不接入云端、正式认证或正式财务计算。运行检查：

```bash
npm run check:web
```

这不是生产部署方案，也不代表正式权限边界已经完成；它用于先验证独立 Web 的交互和资产领域模型。

## 产品方向

- 独立系统：平台核心不依赖主项目市场，也不把 YAPP 运行时当作长期产品边界。
- 资产治理：围绕资产全生命周期、责任归属、使用调配、凭证、维修和审计形成可追溯记录。
- 资产范围：覆盖实物资产、数字资产、软件授权、车辆和设备。
- 财务范围：纳入采购、折旧、预算和财务对账。
- 角色范围：只设置超级管理员、高级管理员和员工三个角色；具体权限矩阵仍需定义。
- 部署形态：确定为单组织内部 Web 系统；不建设多租户 SaaS，也不按对外自托管产品交付。
- 数据起点：不迁移当前 YAPP 本地数据，正式平台从零建账；YAPP 仅保留为领域参考。
- 当前运行约束：没有云服务器供测试，Phase 1 先支持本地开发和组织内网验收；生产运行环境待定。
- 先定边界再扩张：生产运行环境、财务规则和外部集成等未决事项确认前，不把推测写成已实现功能。

## 当前仓库的历史基线

以下能力来自原 YAPP Panel，不等于正式平台已经实现；它们只用于提取领域概念和验证交互：

- 总览页：线下资产数量、状态分布、总价值、最近日志，以及线上资源数量入口。
- 线下资产：新增和编辑实物名称、分类、购入/退出时间、状态、价值、位置、使用人、备注。
- 资产权限与调配：主账号可查看全部资产；子账号只看公司公共资产和本人资产。公司资产支持归还公共、单人分配和多人共享，个人资产即使主账号可见也不能调配。
- 使用权申请：子账号可申请公司公共资源，主账号可同意或拒绝；同意后自动追加使用人并留下不可删除的资产日志。
- 物品日志：创建、更新、维修保养、使用、购入和退出记录均追加到时间线；界面不提供历史日志删除或修改入口。
- 关联凭证：支持图片和 PDF 本地持久化；保存资产时自动尝试上传到宿主选择的线上文件库，成功后详情页直接打开线上文件，失败只提示并保留本地副本。
- AI 图片识别入口：上传识别材料后，调用宿主提供的识别能力，结果以可编辑草稿回填，用户确认后才保存。
- 线上资产：默认只显示知识库和文件库的数量、分类与入口；不复制外部数据。

## 历史 YAPP 基线

当前仓库仍保留原 `marketplace-package-format.md` Mini App v2 结构，作为历史功能参考和过渡检查对象。该结构不属于正式平台目标，也不再作为正式用户入口：

```text
manifest.json
marketplace.json
assets/icon.svg
panels/asset-ledger-panel.panel/
  panel-app.json
  index.html
  styles.css
  app.js
```

扩展 ID 为 `asset.ledger`，初始版本为 `0.1.0`，运行模式为 `panel-only`。独立 Web 平台建立后，这套 YAPP 清单和 Panel 将归档或删除，不再继续发布。

## 历史基线检查

项目不依赖第三方 npm 包。运行：

```bash
npm run check
```

该检查会验证根清单、Panel 目录、入口文件、图标、ID、版本、路径和身份清单冲突。生成发布包后，`npm run check:release` 还会校验 `.napp` 元数据和每个文件的真实 SHA-256。

具备 Desktop App Runtime 工具后，发布前运行：

```bash
napp inspect .
napp validate-publish . --mode bundle
napp pack . --mode bundle
```

当前工作区没有官方 `napp` 命令，因此提供了零依赖的兼容打包命令，生成同样的 bundle 元数据、真实 SHA-256 和 ZIP 容器：

```bash
npm run release
```

产物位于 `dist/asset.ledger-0.1.0.yapp`，ZIP 根目录直接包含 `manifest.json`、`marketplace.json`、运行组件和 `.napp/`。压缩包不超过后台默认 10 MiB；如果主项目有官方 Desktop App Runtime，交付前仍建议用官方 `napp validate-publish` 和实际安装器复核一次。

## 历史宿主桥接契约

以下契约只用于理解旧 Panel 的宿主依赖，不是正式平台接口。清单声明了 `hostBridge` 能力，但 App 可以在没有桥接实现时启动。旧宿主如需接入线上资产和 AI，需要在 Panel 环境注入 `window.assetLedgerHost`。AI 只保留版本化接口，不绑定模型、供应商或请求方式：

```js
window.assetLedgerHost = {
  access: {
    async getContext({ contractVersion }) {
      // 主项目从自己的登录态和权限系统返回当前账号与员工列表。
      // role: owner = 主账号/老板；member = 子账号/员工。
      return {
        contractVersion,
        actor: { id: "owner-001", name: "老板", role: "owner" },
        members: [
          { id: "employee-a", name: "员工 A", role: "member" },
          { id: "employee-b", name: "员工 B", role: "member" },
          { id: "employee-c", name: "员工 C", role: "member" },
        ],
        permissions: {
          viewAll: true,
          manageAllocation: true,
          approveRequests: true,
          requestAllocation: false,
          returnOwnCompany: false,
        },
      };
    },
    async authorize({ contractVersion, action, assetId, targetUserIds }) {
      // 生产环境必须由主项目再次校验登录态、资产产权和目标成员权限。
      // 返回 false 或 { allowed: false, reason } 会阻止本次调配/申请。
      console.debug("asset-ledger authorization", { contractVersion, action, assetId, targetUserIds });
      return { allowed: true };
    },
  },
  async getOnlineLibraries() {
    return [
      {
        type: "knowledge",
        name: "知识库",
        provider: "宿主平台",
        count: 12,
        entryUrl: "https://example.com/knowledge",
        categories: [{ name: "流程文档", count: 8, url: "https://example.com/knowledge/process" }],
      },
      {
        type: "files",
        name: "文件库",
        provider: "宿主平台",
        count: 34,
        entryUrl: "https://example.com/files",
        categories: [{ name: "凭证", count: 20, url: "https://example.com/files/certificates" }],
      },
    ];
  },
  fileLibrary: {
    async upload({ contractVersion, asset, attachment }) {
      // 主项目根据当前用户接入钉钉、飞书、企业微信、OneDrive或自建文件库。
      // attachment.file 是浏览器 File/Blob；不要把平台凭据放进 App 包。
      // 返回：{ provider, fileId, url, name, size, mimeType }
      throw new Error(`请由主项目实现 ${contractVersion}，当前未配置文件库 Provider`);
    }
  },
  ai: {
    async extractAssetFields({ contractVersion, files, requestedFields }) {
      // 主项目在这里接入选定的 AI；不要把 API Key 放进 App 包。
      // files: [{ name, type, dataUrl }]
      // requestedFields: ["name", "category", "purchaseDate", "exitDate", "status", "value", "location", "custodian", "notes"]
      // 返回：{ contractVersion, fields: { ... } }
      throw new Error(`请由主项目实现 ${contractVersion}，当前未配置 AI Provider`);
    }
  },
  getCurrentUser() {
    return { name: "当前用户" };
  },
};
```

AI 返回字段只能使用上述白名单；日期使用 `YYYY-MM-DD`，状态使用 `active`、`maintenance` 或 `worn`，价值使用非负数字。App 会再次校验返回值，只把有效字段回填到可编辑草稿，用户确认后才保存。

保存资产时，App 会对本次新增的每个附件调用 `fileLibrary.upload`。请求使用契约版本 `asset-ledger.file-library.upload.v1`，并携带资产 ID、名称、分类和附件元数据。主项目应返回可打开的 `http` / `https` 文件链接；App 会把 `provider`、`fileId` 和 `url` 写入附件的 `external` 字段。没有文件库 Provider 或上传失败时，附件状态会标记为本地/失败，并通过轻提示告知用户，不阻止资产保存。

权限和调配使用契约版本 `asset-ledger.access-control.v1`。`access.getContext()` 返回 `actor`、`members` 和可选的 `permissions`；没有显式权限时，App 按 `owner` / `member` 推导：主账号查看全部、审批申请和调配公司资产，子账号查看公司公共与本人资产、申请公共资源、归还本人名下的公司资产。公司资产以 `ownershipType: "company"` 和 `assigneeIds: []` 表示公共资源，以多个 `assigneeIds` 表示共享；个人资产使用 `ownershipType: "personal"`、`ownerId`，不允许进入调配流程。

可选的 `access.authorize()` 会在申请、审批、归还和调整使用人前调用，动作包括 `requestAllocation`、`approveAllocationRequest`、`rejectAllocationRequest`、`returnOwnCompany`、`manageAllocation`。主项目应在这里或自己的数据层再次校验权限；App 的界面过滤不是安全边界，不能替代服务端/宿主鉴权。员工列表应由主项目返回，App 不创建真实账号。

宿主应负责外部平台授权、凭据保管、AI 服务调用、实际文件库上传和最终权限校验；App 只消费已授权结果。`getOnlineLibraries`、`fileLibrary.upload`、`ai.extractAssetFields` 与 `access.*` 都是接口预留，不代表当前已经绑定具体服务。

## 历史基线的数据与安全边界

线下资产和附件使用 Panel 的 IndexedDB 本地持久化；没有 IndexedDB 的运行环境只支持无附件的降级存储。附件单文件限制为 25 MiB。外部 URL 仅接受 `http` / `https`，并在新窗口打开。

包内不包含平台密钥、Token、Cookie、真实客户数据或开发机绝对路径。线上平台和 AI 的具体供应商尚未在需求中指定，因此暂未绑定任何平台 API 或域名。
