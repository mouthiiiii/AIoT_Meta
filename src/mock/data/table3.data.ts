import type {
  Domain,
  Judgment,
  OverallRiskOfBias,
  RobAnswer,
  Studies,
  Table3Data,
} from "../../types/topic";
import { FLOWCHART_QUESTION_TEXT_MAP } from "../../composable/flow-chart/flowchart-text-map";

const POSSIBLE_ANSWERS: {
  val: RobAnswer;
  color: "green" | "red" | "black";
}[] = [
  { val: "Y", color: "green" },
  { val: "PY", color: "green" },
  { val: "PN", color: "red" },
  { val: "N", color: "red" },
  { val: "NI", color: "black" },
];

const buildDomain = (
  domainId: string,
  domainName: string,
  judgment: Judgment,
  responses: RobAnswer[],
): Domain => {
  const questionMap = FLOWCHART_QUESTION_TEXT_MAP[domainName] ?? {};
  const questionIds = Object.keys(questionMap);

  return {
    comments: "",
    notes: "",
    direction_reasoning: null,
    domain_id: domainId,
    domain_name: domainName,
    judgment_reasoning: `依據訊號問題回答綜合判定為 ${judgment}`,
    predicted_direction: null,
    risk_judgment: judgment,
    optional: {
      comments: "",
      direction_reasoning: "",
      notes: "",
      possible_answers: POSSIBLE_ANSWERS,
      predicted_direction: "",
      question_text: "",
    },
    signaling_questions: questionIds.map((qid, i) => ({
      comments: "",
      notes: "",
      evidence: { explanation: "", location: "", quote: "" },
      possible_answers: POSSIBLE_ANSWERS,
      question_id: qid,
      question_text: questionMap[qid] ?? "",
      response: responses[i] ?? "NI",
    })),
  };
};

const buildOverall = (
  judgment: Judgment,
  summary: string,
): OverallRiskOfBias => ({
  direction_of_bias_optional: "",
  direction_reasoning: "",
  overall_judgement: judgment,
  overall_rational_summary: summary,
  comments: "",
  notes: "",
  optional: {
    comments: "",
    direction_reasoning: "",
    notes: "",
    possible_answers: POSSIBLE_ANSWERS,
    predicted_direction: "",
  },
});

// 對應 GET /topics/{topic_id}/results/table3?task_id=... -> res.data = Table3Data
export const mockTable3Results: Record<string, Table3Data> = {
  "task-001": {
    task_id: "task-001",
    author: "Chen et al.",
    year: "2024",
    created_at: "2026-09-05T01:20:00Z",
    filename: "fall-detection-rct-2024.pdf",
    pico_data: {
      title: "AIoT-based Fall Detection in Long-term Care: A RCT",
      participants: "長照機構住民，年齡 ≥ 65 歲",
      interventions: "AIoT 跌倒偵測系統 + 標準照護",
      outcomes: "跌倒發生率、通報時間",
      methods: "Cluster randomized controlled trial",
      notes: "",
    },
    rob_data: {
      domains: [
        buildDomain("D1", "D1", "Low", ["Y", "Y", "N"]),
        buildDomain("D2A", "D2A", "Low", [
          "NI",
          "NI",
          "N",
          "N",
          "N",
          "Y",
          "N",
        ]),
        buildDomain("D3", "D3", "Low", ["Y", "N", "N", "N"]),
        buildDomain("D4", "D4", "Low", ["N", "N", "NI", "N", "N"]),
        buildDomain("D5", "D5", "Low", ["Y", "N", "N"]),
      ],
      overall_risk_of_bias: buildOverall(
        "Low",
        "各偏誤領域皆判定為低風險，整體偏誤風險為低風險。",
      ),
    },
  },
  "task-002": {
    task_id: "task-002",
    author: "Lin & Wu",
    year: "2023",
    created_at: "2026-09-06T02:05:00Z",
    filename: "wearable-sensor-elderly-2023.pdf",
    pico_data: {
      title: "Wearable Sensor Fall Alerting for Elderly Residents",
      participants: "社區型長照機構住民",
      interventions: "穿戴式跌倒警示裝置",
      outcomes: "跌倒通報時間",
      methods: "Parallel randomized controlled trial",
      notes: "分配隱藏方式未明確描述",
    },
    rob_data: {
      domains: [
        buildDomain("D1", "D1", "Some concerns", ["Y", "NI", "N"]),
        buildDomain("D2A", "D2A", "Low", [
          "NI",
          "NI",
          "N",
          "N",
          "N",
          "Y",
          "N",
        ]),
        buildDomain("D3", "D3", "Low", ["Y", "N", "N", "N"]),
        buildDomain("D4", "D4", "Some concerns", ["N", "Y", "NI", "NI", "NI"]),
        buildDomain("D5", "D5", "Low", ["Y", "N", "N"]),
      ],
      overall_risk_of_bias: buildOverall(
        "Some concerns",
        "分配隱藏與結果測量領域存在部分疑慮，整體偏誤風險為部分疑慮。",
      ),
    },
  },
  "task-004": {
    task_id: "task-004",
    author: "Park et al.",
    year: "2024",
    created_at: "2026-10-18T07:00:00Z",
    filename: "wearable-sleep-quality-2024.pdf",
    pico_data: {
      title: "Wearable Devices and Sleep Quality: A Systematic Review",
      participants: "社區自願受試者",
      interventions: "穿戴式睡眠監測裝置 + 回饋訊息",
      outcomes: "睡眠效率",
      methods: "Crossover randomized controlled trial",
      notes: "",
    },
    rob_data: {
      domains: [
        buildDomain("D1", "D1", "Low", ["Y", "Y", "N"]),
        buildDomain("D2A", "D2A", "High", [
          "Y",
          "Y",
          "Y",
          "Y",
          "Y",
          "N",
          "Y",
        ]),
        buildDomain("D3", "D3", "Some concerns", ["N", "NI", "NI", "NI"]),
        buildDomain("D4", "D4", "Low", ["N", "N", "N", "N", "N"]),
        buildDomain("D5", "D5", "Low", ["Y", "N", "N"]),
      ],
      overall_risk_of_bias: buildOverall(
        "High",
        "介入偏離（D2A）領域判定為高風險，整體偏誤風險為高風險。",
      ),
    },
  },
};

const COLUMN_LABELS: Record<string, string> = {
  D1: "Bias arising from the randomization process",
  D2A: "Bias due to deviations from intended interventions",
  D3: "Bias due to missing outcome data",
  D4: "Bias in measurement of the outcome",
  D5: "Bias in selection of the reported result",
  Overall: "Overall risk of bias",
};

// 對應 GET /topics/{topic_id}/results/table3（未帶 task_id）
// -> res.data = { traffic_light_data: { columns, studies, column_labels } }
export const mockTrafficLightData: Record<
  string,
  { columns: string[]; studies: Studies[]; column_labels: Record<string, string> }
> = {
  "topic-001": {
    columns: ["D1", "D2A", "D3", "D4", "D5", "Overall"],
    column_labels: COLUMN_LABELS,
    studies: [
      {
        task_id: "task-001",
        study_id: "Chen et al. (2024)",
        judgments: {
          D1: "Low",
          D2A: "Low",
          D3: "Low",
          D4: "Low",
          D5: "Low",
          Overall: "Low",
        },
      },
      {
        task_id: "task-002",
        study_id: "Lin & Wu (2023)",
        judgments: {
          D1: "Some concerns",
          D2A: "Low",
          D3: "Low",
          D4: "Some concerns",
          D5: "Low",
          Overall: "Some concerns",
        },
      },
    ],
  },
  "topic-002": {
    columns: ["D1", "D2A", "D3", "D4", "D5", "Overall"],
    column_labels: COLUMN_LABELS,
    studies: [
      {
        task_id: "task-004",
        study_id: "Park et al. (2024)",
        judgments: {
          D1: "Low",
          D2A: "High",
          D3: "Some concerns",
          D4: "Low",
          D5: "Low",
          Overall: "High",
        },
      },
    ],
  },
};
