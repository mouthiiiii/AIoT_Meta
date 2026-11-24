import type { TableResponse2 } from "../../types/topic";

// 對應 GET /topics/{topic_id}/results/table2、POST /tasks/{topic_id}/save_table2
// -> res.data = { topic_id, total, data }
export const mockTable2Results: Record<
  string,
  { topic_id: string; total: number; data: TableResponse2[] }
> = {
  "topic-001": {
    topic_id: "topic-001",
    total: 2,
    data: [
      {
        task_id: "task-001",
        filename: "fall-detection-rct-2024.pdf",
        table2: {
          outcome_type: "跌倒發生率",
          measure: "每千住民日事件數",
          statistical_method: "Poisson regression",
        },
        outcome_abstract: {
          summary: "介入組跌倒發生率顯著低於對照組",
        },
        outcomes: [
          {
            outcome_name: "跌倒發生率",
            exp_name: "AIoT 偵測組",
            ctrl_name: "常規照護組",
            exp: { mean: "2.1", sd_se: "0.8", total: "106" },
            control: { mean: "4.6", sd_se: "1.3", total: "106" },
          },
        ],
      },
      {
        task_id: "task-002",
        filename: "wearable-sensor-elderly-2023.pdf",
        table2: {
          outcome_type: "跌倒通報時間",
          measure: "分鐘",
          statistical_method: "t-test",
        },
        outcome_abstract: {
          summary: "穿戴裝置組通報時間顯著縮短",
        },
        outcomes: [
          {
            outcome_name: "跌倒通報時間",
            exp_name: "穿戴裝置組",
            ctrl_name: "常規照護組",
            exp: { mean: "1.8", sd_se: "0.5", total: "48" },
            control: { mean: "6.2", sd_se: "2.1", total: "48" },
          },
        ],
      },
    ],
  },
};
