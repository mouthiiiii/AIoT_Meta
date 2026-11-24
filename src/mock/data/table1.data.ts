import type { TableResponse } from "../../types/topic";

// 對應 GET /topics/{topic_id}/results/table1、POST /tasks/{topic_id}/save_table1
// -> res.data = { topic_id, total, data }
export const mockTable1Results: Record<
  string,
  { topic_id: string; total: number; data: TableResponse[] }
> = {
  "topic-001": {
    topic_id: "topic-001",
    total: 2,
    data: [
      {
        task_id: "task-001",
        filename: "fall-detection-rct-2024.pdf",
        created_at: "2026-09-05T01:20:00Z",
        "Author (year), country": "Chen et al. (2024), Taiwan",
        basic_information: {
          study_design: "Cluster RCT",
          setting: "長照機構（6 場域）",
          sample_size: "N = 212",
          follow_up: "12 個月",
        },
        intervention_descriptions: {
          intervention: "AIoT 跌倒偵測系統 + 標準照護",
          control: "標準照護",
          duration: "12 個月",
        },
      },
      {
        task_id: "task-002",
        filename: "wearable-sensor-elderly-2023.pdf",
        created_at: "2026-09-06T02:05:00Z",
        "Author (year), country": "Lin & Wu (2023), Taiwan",
        basic_information: {
          study_design: "Parallel RCT",
          setting: "社區型長照機構",
          sample_size: "N = 96",
          follow_up: "6 個月",
        },
        intervention_descriptions: {
          intervention: "穿戴式跌倒警示裝置",
          control: "無穿戴裝置（常規照護）",
          duration: "6 個月",
        },
      },
    ],
  },
  "topic-002": {
    topic_id: "topic-002",
    total: 1,
    data: [
      {
        task_id: "task-004",
        filename: "wearable-sleep-quality-2024.pdf",
        created_at: "2026-10-18T07:00:00Z",
        "Author (year), country": "Park et al. (2024), South Korea",
        basic_information: {
          study_design: "Crossover RCT",
          setting: "社區自願受試者",
          sample_size: "N = 58",
          follow_up: "8 週",
        },
        intervention_descriptions: {
          intervention: "穿戴式睡眠監測裝置 + 回饋訊息",
          control: "僅配戴裝置，無回饋訊息",
          duration: "8 週",
        },
      },
    ],
  },
};
