# Mock 後端

這個資料夾取代了真正的後端。`src/api/*` 內的函式已經全部改接到
`src/mock/server.ts`，不再發出任何真實 HTTP 請求；`src/composable/useWebSocket.ts`
也改接到 `src/mock/socket.ts` 的 pub/sub bus，取代真正的 WebSocket 連線。
專案現在可以完全離線執行（`npm run dev` 不需要連到任何後端）。

## 結構

| 檔案 | 作用 |
| --- | --- |
| `data/*.ts` | 初始示範資料，shape 對齊各 store 對 `res.data` 的用法（見下表） |
| `server.ts` | 「假後端」：維護記憶體內狀態（初始值取自 `data/*`），並持久化到 `localStorage`（key：`aiot-meta-mock-backend-v1`），提供與 `src/api/*` 一一對應的函式 |
| `socket.ts` | 簡單的 pub/sub bus，取代真實 WebSocket，供 `server.ts` 推播檔案狀態、`useWebSocket.ts` 訂閱 |

## API 對應

| `data/*.ts` | 對應真實 API | Store 取用方式 |
| --- | --- | --- |
| `auth.data.ts` | `POST /login`、`POST /login/verify` | `res.data.token` |
| `topics.data.ts` | `GET /topics`、`GET /topics/{id}/details`、`GET /topics/{id}/get_default_interventions` | `res.data.data` / `res.data` |
| `manage.data.ts` | `GET /topics/{id}/files`、`POST /batch/upload`、`DELETE /tasks/{id}`、`POST /topics/{id}/analyze` | `res.data.files` |
| `table1.data.ts` | `GET /topics/{id}/results/table1`、`POST /tasks/{id}/save_table1` | `res.data` = `{ topic_id, total, data }` |
| `table2.data.ts` | `GET /topics/{id}/results/table2`、`POST /tasks/{id}/save_table2` | `res.data` = `{ topic_id, total, data }` |
| `table3.data.ts` | `GET /topics/{id}/results/table3`（含/不含 `task_id`） | 有 `task_id`: `res.data` = `Table3Data`；無則 `res.data.traffic_light_data` |

示範資料的 key 彼此對應：`topic-001` 下有 `task-001`、`task-002`、`task-003`
（`task-003` 停在「正在生成」，模擬尚未完成分析）；`topic-002` 下有 `task-004`、
`task-005`（`task-005` 停在「正在解析」）。這兩個卡在中間狀態的示範資料是靜態的，
不會自動往下跑完——只有透過畫面操作（上傳、按「生成」）觸發的檔案才會走真正的
狀態機並推播 WebSocket 事件。

## 行為說明

- **登入**：帳號密碼只要都非空字串就會成功（不檢查實際帳密）。
- **狀態持久化**：所有變動（新增/刪除 Topic、上傳、刪除檔案、編修並儲存表格…）
  都會寫回 `localStorage`，重新整理頁面後仍會保留。可在瀏覽器 DevTools console
  執行 `__mockBackend.reset()`（僅限 `npm run dev`）清空並還原成初始示範資料，
  或 `__mockBackend.getState()` 檢視目前狀態。
- **上傳 → 分析流程**：`postBatchUpload` 會讓新檔案依序經過
  等待解析 → 正在解析 → 可生成；按下「生成」（`postTopicsAnalyze`）後再依序經過
  等待生成 → 正在生成 → 已生成，每次狀態變化都會透過 `socket.ts` 推播，
  跟真正 WebSocket 的行為一致。檔案到達「已生成」時，會自動補上一筆空白的
  Table1 / Table2 / Table3 示範結果（標示「（示範資料）待填寫」），避免結果頁空白。
- **Table1 / Table2 儲存**：因為 store 儲存時不會送回 `task_id`/`filename`，
  mock 會依原本陣列順序把這些欄位補回去（新增/刪除整列目前不支援，跟原本 UI
  行為一致）。
- **Table3 儲存**：會同步更新該 Topic 的 traffic light（紅綠燈總表）判定。
- **匯出（`getTopicsExport`）**：回傳一個以 Table1 資料組成的 CSV 格式 `Blob`
  （非真正的 `.xlsx` 內容），下載檔名仍會是 `.xlsx`，純粹作為離線示範用途。
- **`src/api/auth/manipulation.api.ts`**：專案內沒有任何地方呼叫這支（死碼），
  維持原樣未接線；若未來用到才需要一併處理。

## 如果要改回連真實後端

把 `src/api/*` 內各函式的實作換回原本的 `axios.create(...)` 呼叫即可（可從
git 歷史還原），`src/composable/useWebSocket.ts` 也要換回原本連線到
`wss://meta-backstage-api.retailing-data.net/ws/file-status` 的版本。
