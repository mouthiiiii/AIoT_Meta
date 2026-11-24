import type { TopicItem, Tag } from "../../types/topic";

// 對應 GET /topics -> res.data.data
export const mockTopics: TopicItem[] = [
  {
    topic_id: "topic-001",
    name: "長照機構 AIoT 跌倒偵測成效評估",
    created_at: "2026-09-02T03:15:00Z",
  },
  {
    topic_id: "topic-002",
    name: "穿戴式裝置睡眠品質改善 Meta 分析",
    created_at: "2026-10-18T06:40:00Z",
  },
];

// 對應 GET /topics/{topic_id}/get_default_interventions -> res.data
export const mockDefaultInterventions: Tag[] = [
  {
    title: "AIoT 跌倒偵測系統",
    description: "以感測器／AI 模型即時偵測跌倒事件並通知照護人員",
  },
  {
    title: "常規照護",
    description: "未導入 AIoT 設備之標準照護流程",
  },
];

// 對應 GET /topics/{topic_id}/details -> res.data = { interventions, outcomes }
export const mockTopicDetails: Record<
  string,
  { interventions: Tag[]; outcomes: Tag[] }
> = {
  "topic-001": {
    interventions: [
      {
        title: "AIoT 跌倒偵測系統",
        description: "穿戴式／環境式感測器結合 AI 模型即時偵測跌倒並通報",
        exp: "導入 AIoT 跌倒偵測系統之介入組",
        ctrl: "未導入設備之對照組",
      },
      {
        title: "人工巡視",
        description: "照護人員依排定時間巡視住民",
      },
    ],
    outcomes: [
      {
        title: "跌倒發生率",
        description: "每千住民日跌倒事件數",
        exp: "介入組跌倒發生率",
        ctrl: "對照組跌倒發生率",
      },
      {
        title: "跌倒通報時間",
        description: "跌倒發生至照護人員到場之平均時間（分鐘）",
        exp: "介入組平均通報時間",
        ctrl: "對照組平均通報時間",
      },
    ],
  },
  "topic-002": {
    interventions: [
      {
        title: "穿戴式睡眠監測裝置",
        description: "以穿戴式裝置監測睡眠週期並提供回饋",
      },
    ],
    outcomes: [
      {
        title: "睡眠效率",
        description: "總睡眠時間／臥床時間百分比",
      },
    ],
  },
};
