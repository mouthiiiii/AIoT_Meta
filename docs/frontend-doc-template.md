# 前端專案文件內容架構模板

### 1. 專案概述

- 專案資訊
  - 專案名稱: Meta analysis前端
  - 專案類型: 醫療文獻判讀功能後台
  - 開發時間: 2026/01-2026/04
  - 維護人員: Mouth
- 專案目標
  - `描述此系統解決的問題與核心價值`
- 主要功能
  - `列出專案使用到的所有功能`
- 技術棧
  - `列出所有使用技術框架, 以下為範例`
  ```csvpreview
  技術/框架, 版本
  Vue3, 3.4.x
  Typescript, 5.x
  狀態管理, Pinia
  Built Tool, Vite
  ```

### 2. 系統架構

- 整體架構說明
  - `在此詳細描述，以下為範例`
  - `前端使用 Vue3 SPA，透過 RESTful API 與 FastAPI backend 溝通，並透過 JWT 做身份驗證`
- 資料流
  - `在此描述所有功能資料流，以下為範例`
  - `A功能: Component → Composable → API → Backend → Response → Store → UI 更新`
- 狀態管理設計
  - Store分類: `例如: userStore / productStore / orderStore`
  - 是否單向資料流: `是(Pinia) / 否`

### 3. 專案結構

```
src/
 ├── api/             # `這裡說明，以下同`
 ├── assets/          #
 ├── components/      #
 ├── composables/     #
 ├── composables/     #
 ├── layouts/         #
 ├── router/          #
 ├── stores/          #
 ├── styles/          #
 ├── types/           #
 ├── views/           #
 ├── App.vue          #
 ├── main.ts          #
 └── style.css        #
```

### 4. 環境設定

- 安裝方式
  ```
  範例:
  npm install
  npm run dev
  ```
- 環境變數
  - `列出所有變數，以下為範例`
  ```csvpreview
  變數名稱, 說明
  VITE_API_URL, 後端 API base URL
  ```

### 5. 核心技術說明

- Vue 使用方式
  - `{{TODO}}，以下為範例`
  - `全專案使用 Composition API + <script setup>`
- TypeScript 使用策略
  - `{{TODO}}，以下為範例`
  - `開啟 strict mode`
  - `禁止 any（特殊情況除外）`
- 狀態管理策略
  - `{{TODO}}，以下為範例`
  - `使用 Pinia，依 domain 分 store`

### 6. 型別設計

- 型別分類
  - `在此列出所有型別分類，以下為範例`
  - `API Model: UserResponse`
  - `UI Model: UserViewModel`
- 型別範例
  - `在此詳細說明，以下為範例`
  ```Typescript
  export interface User {
    id: number
    name: string
  }
  ```
- 設計原則
  - `{{TODO}}型別設計的原則與限制，以下為範例`
  - `避免過度泛型，優先清楚易懂`

### 7. Composable 設計

- 命名規則
  - `{{TODO}}，以下為範例`
  - `useXXX`
- 使用場景
  - `{{TODO}}，以下為範例`
  - `API 呼叫、表單邏輯、共用狀態`
  ```Typescript
  export function useUser() {
    const user = ref(null)
    return { user }
  }
  ```

### 8. API 設計

- API 呼叫方式
  - `{{TODO}}，以下為範例`
  - `axios instance`
- API 清單
  - `在此列出所有API，以下為範例`
  ```csvpreview
  API, Method, 說明
  /login, POST, 使用者登入
  ```
- 錯誤處理
  - `在此列出所有情形，以下為範例`
  - `axios interceptor 統一處理 401`

### 9. 功能模組

- 模組名稱:
  - 功能描述:
  - 使用元件:
  - API:
  - `以下為範例`
  ```
  模組名稱: 商品管理
      功能描述: CRUD 商品
      使用元件: 使用 Table + Modal
      API：/products
  ```

### 10. 元件設計

- 共用元件
  - `說明本專案用了哪些共用元件`
  ```csvpreview
  元件名稱, 功能
  Button, 通用按鈕
  Modal, 彈窗
  ```
- Props / Emits
  - `{{TODO}}父/子元件設定的相關內容，以下為範例`
  ```Typescript
  defineProps<{ title: string }>()
  defineEmits<{ (e: 'submit'): void }>()
  ```

### 11. 表單與驗證

- `{{TODO}}所有需要用到表單和驗證的部份，以下為範例`
- 使用 vee-validate + yup （表單管理 + schema 驗證）
- 即時驗證 email/password

### 12. 權限與安全

- `{{TODO}}做了哪些權限與安全管控機制，以下為範例`
- JWT token
  - Token 儲存在：
    - memory（優先）或 localStorage（視需求）
  - 每次 API request 透過 axios interceptor 自動帶入 Authorization header
- Route Guard
- 防 XSS（escape input）
  - 不使用 v-html 渲染未處理內容
  - 所有使用者輸入皆經過 escape / sanitize

### 13. 效能優化

- `{{TODO}}做了哪些效能優化項目，以下為範例`
- Lazy loading routes
- 圖片壓縮
- Code splitting

### 14. 測試

- `{{TODO}}做了哪些測試？測試結果？以下為範例`
- 測試工具
  - Unit Test：Vitest
    - 覆蓋率 70%
  - Component Test：Vue Test Utils
  - E2E：Cypress
- 測試範圍
  - Composable（API / logic）
  - Component（UI render）
  - Store（狀態變化）

### 15. 佈署

- `{{TODO}}如何佈署，以下為範例`

```bash=
npm run build
```

### 16. 常見問題

- `{{TODO}}專案常見問題，以下為範例`

1. 問題： API timeout
   - 原因： 後端回應過慢
   - 解法：
     - 設定 axios timeout
     - 加入 retry 機制
     - 顯示 loading spinner
2. 問題： CORS error
   - 原因： 後端未允許 domain
   - 解法：
     - 調整 backend CORS 設定

### 17. 已知限制

- `{{TODO}}專案遇到的限制，以下為範例`
- 不支援 Internet Explorer（使用 ES modules）
- 不支援 Safari / RWD
- 未支援離線模式
- 行動裝置 UI 僅支援基本功能
- 大量資料表（>10k rows）效能較差

### 18. 未來優化

- `{{TODO}}根據此專案目前成果，未來能做哪些優化項目，以下為範例`
- 技術優化
  - 加入 SSR（提升 SEO 與首屏速度）
  - 導入 micro-frontend（大型系統拆分）
- UX 優化
  - Skeleton loading
  - 更細緻的 error handling UI
  - 優化 loading / 轉場 體驗
- 效能優化
  - 優化頁面記憶體使用效能
  - Virtual scrolling（大表格）
  - API caching（react-query / vue-query）
- 開發體驗
  - 自動產生 API typing（OpenAPI → TS）
  - Storybook 建立元件文件
