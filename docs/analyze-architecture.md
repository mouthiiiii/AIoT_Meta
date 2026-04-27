### 1. 專案概述

- 專案資訊
  - 專案名稱: aiot-meta-backstage（見 `package.json:name`）
  - 專案類型: Vue 3 SPA 後台系統（Topic 管理 / 上傳生成 / 結果表格編修 / RoB 2.0）
  - 開發時間: 待確認
  - 維護人員: Mouth
- 專案目標
  - 以 Topic 為單位，上傳多篇 PDF 文獻，觸發後端生成；前端提供 Table1/Table2/Table3 的結果瀏覽與人工修正、匯出。
- 主要功能
  - 登入 / token 驗證（route guard）
  - Topic 列表與切換（含建立/刪除 Topic）
  - Topic 管理：批次上傳 PDF、檔案狀態即時更新（WebSocket）、刪除檔案、觸發生成（Analyze）
  - Intervention / Outcome 管理（新增/編輯/刪除、Regenerate）
  - 結果頁：Table1 / Table2 / Table3（含儲存、未儲存離開提醒）
  - 匯出 Topic 結果（xlsx blob 下載）
- 技術棧

```csvpreview
技術/框架, 版本
Vue, 3.5.24
Vite, 7.2.4
TypeScript, 5.9.3
Vue Router, 4.6.4
狀態管理(Pinia), 3.0.4
HTTP Client(Axios), 1.13.3
Icons(@iconify/vue), 5.0.0
Flow(@vue-flow/core), 1.48.2
SCSS(sass), 1.97.3
型別檢查(vue-tsc), 3.1.4
```

### 2. 系統架構

- 整體架構說明
  - 前端採 Vue3 SPA（hash router），透過 REST API 與後端溝通；同時透過 WebSocket 訂閱檔案處理狀態。
  - 根組件 `App.vue` 固定掛載 `DialogLayout`（所有 modal）與 `Toast`（全站通知），並用 `<router-view>` 呈現頁面。
  - Pinia stores 直接負責 API 呼叫與狀態更新（未抽出共用 data service layer）。
- 資料流
  - 登入: `LoginCard.vue → authStore.login → POST /login → localStorage(access-token) → router.push('/')`
  - 導航驗證: `router.beforeEach → authStore.verifyToken → POST /login/verify(Bearer) → isLoggedIn 切換 → 需要驗證則導去 /login`
  - Topic 切換: `TopicList.vue → topicStore.setActive/setTarget(localStorage) → (Manage/Result) 讀取 topicStore.active`
  - 檔案狀態: `Manage.vue → useWebSocket.subscribe(topic_id) → ws message → manageStore.updateFileStatus → UI 更新`
  - 結果儲存: `Table_*.vue → result*Store(state) → postSaveTable* → store.updateData → UI 更新`
- 狀態管理設計
  - Store分類: `auth / topic / manage / result / result2 / result3 / dialog / toast / sidebar`
  - 是否單向資料流: 是（Pinia state 管理；但 View 會直接呼叫 store actions 改 state）

### 3. 專案結構

```
src/
 ├── api/                  # REST API modules（axios.create per file）
 ├── assets/               # 圖片/素材
 ├── components/           # shared + feature components（含 dialog/）
 ├── composable/           # （注意：實際為 composable，非 composables）WS、directive、utils、flow data
 ├── layouts/              # AuthLayout/MainLayout/DialogLayout
 ├── router/               # routes + guard
 ├── stores/               # Pinia stores（直接呼叫 API）
 ├── styles/               # SCSS（由 vite 全域注入 index.scss）
 ├── types/                # domain types（topic/manage/toast）
 ├── views/                # pages（含 result 子路由）
 ├── App.vue               # root component
 ├── main.ts               # app bootstrap
 └── style.css             # global css
```

### 4. 環境設定

- 安裝方式

```bash
npm install
npm run dev
```

- Scripts（依 `package.json`）
  - `npm run dev`: `vite --host`
  - `npm run build`: `vue-tsc -b && vite build`
  - `npm run preview`: `vite preview`
- 環境變數（依 `.env.*` 與程式碼引用）

```csvpreview
變數名稱, 說明, development, production
VITE_BUILD, API base URL（axios baseURL）, https://meta-backstage-api.retailing-data.net/, https://meta-backstage-api.retailing-data.net/
```

- Vite 設定重點（依 `vite.config.ts`）
  - 路徑別名: `@` → `src/`
  - 全域 SCSS 注入: 自動 `@use "@/styles/index.scss" as *;`
  - build base path: `/projects/Meta_analysis/manage/`（部署路徑依賴，需與實際 host 路徑一致）

### 5. 核心技術說明

- Vue 使用方式
  - 全專案使用 Composition API + `<script setup>`
  - 使用 layouts 形成骨架，頁面由 router-view 注入
- TypeScript 使用策略
  - 有定義 domain types（`src/types/*`），但仍存在 `any`（例如部分 API response/表格更新流程）
  - strict mode 是否開啟: 待確認（需檢視 `tsconfig*.json`）
- 狀態管理策略
  - 使用 Pinia，依 domain 分 store
  - store actions 直接呼叫 API 並更新 store state

### 6. 型別設計

- 型別分類
  - API/Domain model: `src/types/topic.ts`（Topic、Table1/2/3、RoB domain）、`src/types/manage.ts`（檔案狀態）、`src/types/toast.ts`（toast）
- 型別範例

```Typescript
export interface TopicItem {
  topic_id: string;
  name: string;
  created_at: string;
}
```

- 設計原則
  - 以後端回應 shape 為主，補上 UI 需要的 union type（如 `Judgment`、`RobAnswer`）
  - `any` 仍存在，後續可補齊 API typing（待確認是否有 OpenAPI）

### 7. Composable 設計

> 目錄實際為 `src/composable/`（目前 `src/composables/` 未實作）。

- 命名規則
  - `useXXX`（例如 `useWebSocket`）
- 使用場景
  - `autoTextarea`：全域 directive `v-auto-textarea`（自動調整 textarea 高度，並支援 window event `auto-textarea-resize`）
  - `useWebSocket`：檔案狀態 websocket（singleton、reconnect、topic 訂閱）
  - `flow-chart*`：RoB domain flow nodes/edges 生成（供 `DomainFlow` dialog 顯示）

### 8. API 設計

- API 呼叫方式
  - 每個 module 各自 `axios.create({ baseURL: import.meta.env.VITE_BUILD })`
  - 未見共用 axios instance / interceptor（例如統一注入 token、統一處理 401）：待確認是否需要
- API 清單（依實際 modules 彙整）

```csvpreview
API, Method, 說明
/login, POST, 使用者登入（取得 token）
/login/verify, POST, 驗證 token（Authorization: Bearer）
/topics, GET, 取得 Topic 列表
/topics, POST, 新增 Topic
/topics/{topic_id}, DELETE, 刪除 Topic
/topics/{topic_id}/details, GET, 取得 Topic interventions/outcomes
/topics/{topic_id}/get_default_interventions, GET, 取得預設 interventions
/topics/{topic_id}/interventions, POST/PATCH/DELETE, Intervention CRUD
/topics/{topic_id}/outcomes, POST/PATCH/DELETE, Outcome CRUD
/topics/{topic_id}/files, GET, 取得 Topic 檔案列表
/batch/upload, POST, 批次上傳 PDF
/topics/{topic_id}/analyze, POST, 觸發生成流程
/topics/{topic_id}/results/table1, GET, 取得 Table1 結果
/topics/{topic_id}/results/table2, GET, 取得 Table2 結果
/topics/{topic_id}/results/table3, GET, 取得 Table3 traffic light 或單篇資料（含 task_id）
/tasks/{topic_id}/save_table1, POST, 儲存 Table1
/tasks/{topic_id}/save_table2, POST, 儲存 Table2
/tasks/{task_id}/save_table3, POST, 儲存 Table3
/tasks/{task_id}, DELETE, 刪除檔案/任務（依後端定義）
/topics/{topic_id}/export, GET, 匯出（blob/xlsx）
/topics/{topic_id}/regenerate_all, POST, 重新生成 interventions/outcomes（請求格式待確認）
```

- 錯誤處理
  - 目前主要在 store/view 層以 `try/catch` + toast 呈現
  - 未見 axios interceptor 統一處理 401：待確認

### 9. 功能模組

- 模組名稱: Authentication
  - 功能描述: 登入、token 儲存與 route guard 驗證
  - 使用元件: `Login.vue`、`LoginCard.vue`、`AuthLayout.vue`
  - Store: `auth`
  - API: `/login`、`/login/verify`
- 模組名稱: Topic / Manage
  - 功能描述: Topic 列表、Topic CRUD、檔案上傳、檔案狀態、觸發生成、Intervention/Outcome CRUD
  - 使用元件: `TopicList.vue`、`Manage.vue`、dialogs（New\*/Upload/DeleteConfirm/Regenerate）
  - Stores: `topic`、`manage`、`dialog`、`toast`、`sidebar`
  - API: `/topics/*`、`/batch/upload`、`/tasks/*`
  - WS: `wss://meta-backstage-api.retailing-data.net/ws/file-status`
- 模組名稱: Results（Table1/Table2/Table3）
  - 功能描述: 取得結果、編修、儲存、匯出；RoB domain flow 視覺化
  - 使用元件: `Result.vue`、`views/result/*`、`Outcomes.vue`、`Risk.vue`、`Table3Domain.vue`、`OverallDomain.vue`、`DomainFlow.vue`
  - Stores: `result`、`result2`、`result3`、`topic`
  - API: `/topics/{topic_id}/results/*`、`/tasks/*/save_table*`、`/topics/{topic_id}/export`

### 10. 元件設計

- 共用元件

```csvpreview
元件名稱, 功能
Toast, 全站通知呈現（依 toastStore.items）
Tab, 結果頁 tab 切換 UI
TipsWrapper, 區塊提示文字
BtnAnimation, 帶動畫 icon 的按鈕（RoB/AI）
BtnReguard, regenerate 小按鈕
dialog/Basic, Dialog 基底框架（標題/內容 slot/取消/確定）
```

- Props / Emits
  - `Tab.vue`: emits `change({ element, index })`
  - `TableFileList.vue`: emits `remove(manageFile)`
  - `Outcomes.vue`: emits `change`/`remove`
  - 多數 dialog 透過 `dialogStore` 傳遞資料與 callback（非 props）

### 11. 表單與驗證

- 目前已實作
  - 登入：必填驗證（空值提示）、登入失敗顯示帳密錯誤
  - 上傳：限制 PDF、單次最多 30 個檔案
- 目前未實作
  - 未見 vee-validate/yup 等 schema 驗證

### 12. 權限與安全

- JWT token
  - Token 儲存在：`localStorage(access-token)`
  - 驗證: route guard 內每次導航呼叫 `/login/verify`（Bearer token）
  - 其他 API 是否需要 token header：待確認（目前未見 interceptor 自動帶入）
- Route Guard
  - 私有路由使用 `meta.requiresAuth`
  - 未登入導去 `/login?redirect=...`
- 防 XSS / input sanitize
  - 目前未實作（程式碼未見 sanitize/escape；且多使用 textarea/input 的純文字渲染，未見 `v-html`，但仍需需求確認）

### 13. 效能優化

- 目前已實作
  - Route components 使用 dynamic import（lazy load）
- 目前未實作
  - API caching、virtual list、統一 error/retry：目前未見

### 14. 測試

- 目前未實作
  - 未見 Vitest/Cypress 等依賴與 scripts（`package.json` 未包含）
  - 測試檔案/覆蓋率: 目前未實作

### 15. 佈署

- Build

```bash
npm run build
```

- 佈署注意事項
  - `vite.config.ts` 設定 `base: "/projects/Meta_analysis/manage/"`，部署時必須在此子路徑提供靜態檔案，否則資源路徑會錯（待確認實際部署環境路徑）
  - API base URL 由 `VITE_BUILD` 決定（`.env.development` / `.env.production`）

### 16. 常見問題

1. 問題：切換路由時會頻繁驗證 token
   - 原因：router guard 每次導航都 `await auth.verifyToken()`
   - 解法：待確認（可考慮快取/節流/refresh token 策略）
2. 問題：部分 API 可能未帶 Authorization
   - 原因：未見 axios interceptor；目前只有 `/login/verify` 明確帶 Bearer
   - 解法：待確認後端是否需要；若需要可抽共用 axios client

### 17. 已知限制

- `useWebSocket.ts` 的 WS URL 硬編碼（環境切換不易）
- `localStorage.clear()` 會清除所有 key（logout / verify fail 都會觸發），可能影響其他同網域 storage：待確認
- `src/composables/` 目錄目前未實作（實際為 `src/composable/`）

### 18. 未來優化

- 技術優化
  - 建立共用 axios instance（注入 token、統一 401 處理、統一錯誤格式）
  - WS URL 改為 env（例如 `VITE_WS_URL`）
  - 補齊 TypeScript typing（移除 `any`、針對 API response 建模）
- UX / 開發體驗
  - 補上測試工具鏈（Vitest / Vue Test Utils / E2E）與基礎測試
  - 將 dialogs 資料從 `dialogStore.describe.value` 逐步改成具型別的 props（降低耦合）
