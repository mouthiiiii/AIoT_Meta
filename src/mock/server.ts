// 模擬後端：維護記憶體內（並持久化到 localStorage）的狀態，
// 取代 src/api/* 內原本打真實後端的 axios 呼叫。
// 所有函式都回傳 `{ data: ... }`，shape 對齊各 store 原本對 `res.data` 的用法，
// 因此 src/api/* 只需把函式呼叫轉接到這裡，不需要更動任何 store/component。

import type {
  Domain,
  Judgment,
  OutcomeInfo,
  OverallRiskOfBias,
  RegenerateType,
  RobAnswer,
  Studies,
  Table3Data,
  TableResponse,
  TableResponse2,
  Tag,
  TopicItem,
} from "../types/topic";
import type { manageFile, manageStatus } from "../types/manage";
import { FLOWCHART_QUESTION_TEXT_MAP } from "../composable/flow-chart/flowchart-text-map";
import { mockLoginResponse } from "./data/auth.data";
import { mockDefaultInterventions, mockTopicDetails, mockTopics } from "./data/topics.data";
import { mockManageFiles } from "./data/manage.data";
import { mockTable1Results } from "./data/table1.data";
import { mockTable2Results } from "./data/table2.data";
import { mockTable3Results, mockTrafficLightData } from "./data/table3.data";
import { mockSocketBus } from "./socket";

interface MockState {
  topics: TopicItem[];
  topicDetails: Record<string, { interventions: Tag[]; outcomes: Tag[] }>;
  files: Record<string, manageFile[]>;
  table1: Record<string, { topic_id: string; total: number; data: TableResponse[] }>;
  table2: Record<string, { topic_id: string; total: number; data: TableResponse2[] }>;
  table3: Record<string, Table3Data>;
  trafficLight: Record<
    string,
    { columns: string[]; studies: Studies[]; column_labels: Record<string, string> }
  >;
}

const STORAGE_KEY = "aiot-meta-mock-backend-v1";

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));

const seedState = (): MockState => ({
  topics: clone(mockTopics),
  topicDetails: clone(mockTopicDetails),
  files: clone(mockManageFiles),
  table1: clone(mockTable1Results),
  table2: clone(mockTable2Results),
  table3: clone(mockTable3Results),
  trafficLight: clone(mockTrafficLightData),
});

const loadState = (): MockState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as MockState;
  } catch (error) {
    console.warn("[mock backend] 讀取本地狀態失敗，改用預設示範資料", error);
  }
  return seedState();
};

let state: MockState = loadState();

const saveState = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("[mock backend] 寫入本地狀態失敗", error);
  }
};

export const resetMockBackend = () => {
  state = seedState();
  saveState();
};

if (import.meta.env.DEV) {
  (window as unknown as { __mockBackend: unknown }).__mockBackend = {
    getState: () => state,
    reset: resetMockBackend,
  };
}

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const throwDetailError = (detail: string): never => {
  throw { isAxiosError: true, response: { data: { detail } } };
};

let idCounter = 0;
const genId = (prefix: string) => {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
};

const findTopicIdByTask = (task_id: string): string | undefined => {
  return Object.keys(state.files).find((topicId) =>
    state.files[topicId]?.some((file) => file.task_id === task_id),
  );
};

const POSSIBLE_ANSWERS: { val: RobAnswer; color: "green" | "red" | "black" }[] = [
  { val: "Y", color: "green" },
  { val: "PY", color: "green" },
  { val: "PN", color: "red" },
  { val: "N", color: "red" },
  { val: "NI", color: "black" },
];

const DOMAIN_IDS = ["D1", "D2A", "D3", "D4", "D5"];

const COLUMN_LABELS: Record<string, string> = {
  D1: "Bias arising from the randomization process",
  D2A: "Bias due to deviations from intended interventions",
  D3: "Bias due to missing outcome data",
  D4: "Bias in measurement of the outcome",
  D5: "Bias in selection of the reported result",
  Overall: "Overall risk of bias",
};

const createEmptyDomain = (domainId: string): Domain => {
  const questionMap = FLOWCHART_QUESTION_TEXT_MAP[domainId] ?? {};
  return {
    comments: "",
    notes: "",
    direction_reasoning: null,
    domain_id: domainId,
    domain_name: domainId,
    judgment_reasoning: "",
    predicted_direction: null,
    risk_judgment: "",
    optional: {
      comments: "",
      direction_reasoning: "",
      notes: "",
      possible_answers: POSSIBLE_ANSWERS,
      predicted_direction: "",
      question_text: "",
    },
    signaling_questions: Object.keys(questionMap).map((qid) => ({
      comments: "",
      notes: "",
      evidence: { explanation: "", location: "", quote: "" },
      possible_answers: POSSIBLE_ANSWERS,
      question_id: qid,
      question_text: questionMap[qid] ?? "",
      response: "NI" as RobAnswer,
    })),
  };
};

const createEmptyOverall = (): OverallRiskOfBias => ({
  direction_of_bias_optional: "",
  direction_reasoning: "",
  overall_judgement: "",
  overall_rational_summary: "",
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

const createEmptyTable3 = (file: manageFile): Table3Data => ({
  task_id: file.task_id,
  author: file.title || file.filename.replace(/\.pdf$/i, ""),
  year: String(new Date(file.created_at).getFullYear() || new Date().getFullYear()),
  created_at: file.created_at,
  filename: file.filename,
  pico_data: {
    title: file.title || "（示範資料）尚未填寫標題",
    participants: "（示範資料）尚未填寫研究對象",
    interventions: "（示範資料）尚未填寫介入措施",
    outcomes: "（示範資料）尚未填寫結果指標",
    methods: "（示範資料）尚未填寫研究方法",
    notes: "",
  },
  rob_data: {
    domains: DOMAIN_IDS.map(createEmptyDomain),
    overall_risk_of_bias: createEmptyOverall(),
  },
});

const createEmptyTable1Entry = (file: manageFile): TableResponse => ({
  task_id: file.task_id,
  filename: file.filename,
  created_at: file.created_at,
  "Author (year), country": file.title || file.filename,
  basic_information: {
    study_design: "（示範資料）待填寫",
    setting: "（示範資料）待填寫",
    sample_size: "（示範資料）待填寫",
    follow_up: "（示範資料）待填寫",
  },
  intervention_descriptions: {
    intervention: "（示範資料）待填寫",
    control: "（示範資料）待填寫",
    duration: "（示範資料）待填寫",
  },
});

const createEmptyTable2Entry = (file: manageFile): TableResponse2 => ({
  task_id: file.task_id,
  filename: file.filename,
  table2: {
    outcome_type: "（示範資料）待填寫",
    measure: "（示範資料）待填寫",
    statistical_method: "（示範資料）待填寫",
  },
  outcome_abstract: {
    summary: "（示範資料）待填寫",
  },
  outcomes: [
    {
      outcome_name: "（示範資料）待填寫",
      exp_name: "介入組",
      ctrl_name: "對照組",
      exp: { mean: "", sd_se: "", total: "" },
      control: { mean: "", sd_se: "", total: "" },
    },
  ],
});

const ensureTrafficLight = (topic_id: string) => {
  if (!state.trafficLight[topic_id]) {
    state.trafficLight[topic_id] = {
      columns: [...DOMAIN_IDS, "Overall"],
      column_labels: COLUMN_LABELS,
      studies: [],
    };
  }
  return state.trafficLight[topic_id]!;
};

const ensureResultsForTask = (topic_id: string, file: manageFile) => {
  if (!state.table1[topic_id]) {
    state.table1[topic_id] = { topic_id, total: 0, data: [] };
  }
  const table1 = state.table1[topic_id]!;
  if (!table1.data.some((d) => d.task_id === file.task_id)) {
    table1.data.push(createEmptyTable1Entry(file));
    table1.total = table1.data.length;
  }

  if (!state.table2[topic_id]) {
    state.table2[topic_id] = { topic_id, total: 0, data: [] };
  }
  const table2 = state.table2[topic_id]!;
  if (!table2.data.some((d) => d.task_id === file.task_id)) {
    table2.data.push(createEmptyTable2Entry(file));
    table2.total = table2.data.length;
  }

  if (!state.table3[file.task_id]) {
    state.table3[file.task_id] = createEmptyTable3(file);
  }

  const trafficLight = ensureTrafficLight(topic_id);
  if (!trafficLight.studies.some((s) => s.task_id === file.task_id)) {
    trafficLight.studies.push({
      task_id: file.task_id,
      study_id: file.title || file.filename,
      judgments: {
        D1: "",
        D2A: "",
        D3: "",
        D4: "",
        D5: "",
        Overall: "",
      },
    });
  }
};

const scheduleFileStatus = (
  topic_id: string,
  task_id: string,
  steps: { status: manageStatus; delayMs: number }[],
  onFinal?: () => void,
) => {
  let elapsed = 0;
  steps.forEach((step, index) => {
    elapsed += step.delayMs;
    window.setTimeout(() => {
      const file = state.files[topic_id]?.find((f) => f.task_id === task_id);
      if (!file) return;
      file.status = step.status;
      saveState();
      mockSocketBus.emit(topic_id, {
        topic_id,
        updated_at: new Date().toISOString(),
        files: state.files[topic_id],
      });
      if (index === steps.length - 1) onFinal?.();
    }, elapsed);
  });
};

// ---- auth ----

export const mockLogin = async (username: string, password: string) => {
  await delay(400);
  if (!username || !password) throwDetailError("invalid credentials");
  return { data: { token: mockLoginResponse.token } };
};

export const mockVerifyToken = async (token: string) => {
  await delay(200);
  if (!token) throwDetailError("unauthorized");
  return { data: { valid: true } };
};

// ---- topics ----

export const mockGetTopics = async () => {
  await delay(250);
  return { data: { data: state.topics } };
};

export const mockPostTopics = async (name: string) => {
  await delay(300);
  const topic_id = genId("topic");
  const newTopic: TopicItem = {
    topic_id,
    name,
    created_at: new Date().toISOString(),
  };
  state.topics.push(newTopic);
  state.topicDetails[topic_id] = { interventions: [], outcomes: [] };
  state.files[topic_id] = [];
  saveState();
  return { data: { data: state.topics } };
};

export const mockDeleteTopics = async (topic_id: string) => {
  await delay(300);
  const files = state.files[topic_id] ?? [];
  files.forEach((f) => delete state.table3[f.task_id]);
  delete state.files[topic_id];
  delete state.topicDetails[topic_id];
  delete state.table1[topic_id];
  delete state.table2[topic_id];
  delete state.trafficLight[topic_id];
  state.topics = state.topics.filter((t) => t.topic_id !== topic_id);
  saveState();
  return { data: { data: state.topics } };
};

export const mockGetTopicsDetail = async (topic_id: string) => {
  await delay(250);
  return { data: state.topicDetails[topic_id] ?? { interventions: [], outcomes: [] } };
};

export const mockGetDefaultInterventions = async (_topic_id: string) => {
  await delay(200);
  return { data: clone(mockDefaultInterventions) };
};

export const mockPostTopicsInterventions = async (
  topic_id: string,
  title: string,
  description: string,
) => {
  await delay(300);
  const detail = state.topicDetails[topic_id] ?? (state.topicDetails[topic_id] = { interventions: [], outcomes: [] });
  if (detail.interventions.some((item) => item.title === title)) {
    throwDetailError("title duplicate");
  }
  detail.interventions.push({ title, description });
  saveState();
  return { data: { all_interventions: detail.interventions } };
};

export const mockPatchTopicsInterventions = async (
  topic_id: string,
  title: string,
  description: string,
) => {
  await delay(300);
  const detail = state.topicDetails[topic_id];
  const item = detail?.interventions.find((i) => i.title === title);
  if (item) item.description = description;
  saveState();
  return { data: { all_interventions: detail?.interventions ?? [] } };
};

export const mockDeleteTopicsInterventions = async (topic_id: string, title: string) => {
  await delay(300);
  const detail = state.topicDetails[topic_id];
  if (detail) detail.interventions = detail.interventions.filter((i) => i.title !== title);
  saveState();
  return { data: { all_interventions: detail?.interventions ?? [] } };
};

export const mockPostTopicsOutcomes = async (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  await delay(300);
  const detail = state.topicDetails[topic_id] ?? (state.topicDetails[topic_id] = { interventions: [], outcomes: [] });
  if (detail.outcomes.some((item) => item.title === title)) {
    throwDetailError("title duplicate");
  }
  detail.outcomes.push({ title, description, exp: exp ?? "", ctrl: ctrl ?? "" });
  saveState();
  return { data: { all_outcomes: detail.outcomes } };
};

export const mockPatchTopicsOutcomes = async (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  await delay(300);
  const detail = state.topicDetails[topic_id];
  const item = detail?.outcomes.find((i) => i.title === title);
  if (item) {
    item.description = description;
    item.exp = exp ?? "";
    item.ctrl = ctrl ?? "";
  }
  saveState();
  return { data: { all_outcomes: detail?.outcomes ?? [] } };
};

export const mockDeleteTopicsOutcomes = async (
  topic_id: string,
  title: string,
  _include_table2_result?: boolean,
) => {
  await delay(300);
  const detail = state.topicDetails[topic_id];
  if (detail) detail.outcomes = detail.outcomes.filter((i) => i.title !== title);
  saveState();
  return { data: { all_outcomes: detail?.outcomes ?? [], table2_result: undefined } };
};

export const mockPostTopicsRegenerateAll = async (
  _topic_id: string,
  _regenerate_type: RegenerateType,
) => {
  await delay(800);
  return { data: {} };
};

export const mockGetTopicsExport = async (topic_id: string) => {
  await delay(400);
  const topic = state.topics.find((t) => t.topic_id === topic_id);
  const rows = state.table1[topic_id]?.data ?? [];
  const basicKeys = Object.keys(rows[0]?.basic_information ?? {});
  const header = ["Author (year), country", ...basicKeys];
  const escape = (value: string) => `"${String(value).replace(/"/g, '""')}"`;
  const lines = [
    header.join(","),
    ...rows.map((row) =>
      [row["Author (year), country"], ...basicKeys.map((key) => row.basic_information[key] ?? "")]
        .map(escape)
        .join(","),
    ),
  ];
  const content = [
    `# ${topic?.name ?? topic_id}`,
    "# 離線示範匯出（CSV 格式），非真實 xlsx 內容",
    ...lines,
  ].join("\n");
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  return { data: blob };
};

export const mockPostTopicsAnalyze = async (topic_id: string) => {
  await delay(300);
  const files = state.files[topic_id] ?? [];
  const eligible = files.filter((f) => f.status === "可生成" || f.status === "等待生成");
  eligible.forEach((file) => {
    file.status = "等待生成";
  });
  saveState();

  eligible.forEach((file) => {
    scheduleFileStatus(
      topic_id,
      file.task_id,
      [
        { status: "正在生成", delayMs: 1200 },
        { status: "已生成", delayMs: 2200 },
      ],
      () => {
        ensureResultsForTask(topic_id, file);
        saveState();
      },
    );
  });

  return { data: { files: state.files[topic_id] ?? [] } };
};

// ---- results ----

export const mockGetTopicsResultsTable1 = async (topic_id: string) => {
  await delay(300);
  return { data: state.table1[topic_id] ?? { topic_id, total: 0, data: [] } };
};

export const mockGetTopicsResultsTable2 = async (topic_id: string) => {
  await delay(300);
  return { data: state.table2[topic_id] ?? { topic_id, total: 0, data: [] } };
};

export const mockGetTopicsResultsTable3 = async (topic_id: string, task_id?: string) => {
  await delay(300);
  if (task_id) {
    const fallback: Table3Data = {
      task_id,
      author: "",
      year: "",
      created_at: "",
      filename: "",
      pico_data: {
        title: "",
        participants: "",
        interventions: "",
        outcomes: "",
        methods: "",
        notes: "",
      },
      rob_data: {
        domains: DOMAIN_IDS.map(createEmptyDomain),
        overall_risk_of_bias: createEmptyOverall(),
      },
    };
    return { data: state.table3[task_id] ?? fallback };
  }
  return {
    data: {
      traffic_light_data:
        state.trafficLight[topic_id] ?? { columns: [], studies: [], column_labels: {} },
    },
  };
};

export const mockPostSaveTable1 = async (
  topic_id: string,
  body: {
    data: {
      "Author (year), country": string;
      basic_information: Record<string, string>;
      intervention_descriptions: Record<string, string>;
    }[];
  },
) => {
  await delay(300);
  const original = state.table1[topic_id]?.data ?? [];
  const merged: TableResponse[] = body.data.map((item, i) => ({
    task_id: original[i]?.task_id ?? "",
    filename: original[i]?.filename ?? "",
    created_at: original[i]?.created_at ?? "",
    ...item,
  }));
  state.table1[topic_id] = { topic_id, total: merged.length, data: merged };
  saveState();
  return { data: state.table1[topic_id] };
};

export const mockPostSaveTable2 = async (
  topic_id: string,
  body: {
    data: {
      table2: Record<string, string>;
      outcomes: {
        outcome_name: string;
        exp_name: string;
        ctrl_name: string;
        exp: OutcomeInfo;
        control: OutcomeInfo;
      }[];
    }[];
  },
) => {
  await delay(300);
  const original = state.table2[topic_id]?.data ?? [];
  const merged: TableResponse2[] = body.data.map((item, i) => ({
    task_id: original[i]?.task_id ?? "",
    filename: original[i]?.filename ?? "",
    outcome_abstract: original[i]?.outcome_abstract ?? {},
    ...item,
  }));
  state.table2[topic_id] = { topic_id, total: merged.length, data: merged };
  saveState();
  return { data: state.table2[topic_id] };
};

export const mockPostSaveTable3 = async (task_id: string, body: { data: Table3Data }) => {
  await delay(300);
  state.table3[task_id] = body.data;

  const topic_id = findTopicIdByTask(task_id);
  if (topic_id) {
    const trafficLight = ensureTrafficLight(topic_id);
    let study = trafficLight.studies.find((s) => s.task_id === task_id);
    if (!study) {
      study = { task_id, study_id: body.data.filename, judgments: {} };
      trafficLight.studies.push(study);
    }
    body.data.rob_data.domains.forEach((domain) => {
      study!.judgments[domain.domain_name] = domain.risk_judgment as Judgment;
    });
    study.judgments["Overall"] = body.data.rob_data.overall_risk_of_bias.overall_judgement;
  }

  saveState();
  return { data: state.table3[task_id] };
};

// ---- manage / files ----

export const mockGetTopicsFiles = async (topic_id: string) => {
  await delay(250);
  return { data: { files: state.files[topic_id] ?? [] } };
};

export const mockDeleteTasks = async (task_id: string) => {
  await delay(300);
  const topic_id = findTopicIdByTask(task_id);
  if (topic_id) {
    state.files[topic_id] = (state.files[topic_id] ?? []).filter((f) => f.task_id !== task_id);
    if (state.table1[topic_id]) {
      state.table1[topic_id]!.data = state.table1[topic_id]!.data.filter((d) => d.task_id !== task_id);
      state.table1[topic_id]!.total = state.table1[topic_id]!.data.length;
    }
    if (state.table2[topic_id]) {
      state.table2[topic_id]!.data = state.table2[topic_id]!.data.filter((d) => d.task_id !== task_id);
      state.table2[topic_id]!.total = state.table2[topic_id]!.data.length;
    }
    if (state.trafficLight[topic_id]) {
      state.trafficLight[topic_id]!.studies = state.trafficLight[topic_id]!.studies.filter(
        (s) => s.task_id !== task_id,
      );
    }
  }
  delete state.table3[task_id];
  saveState();
  return { data: { files: (topic_id ? state.files[topic_id] : []) ?? [] } };
};

export const mockPostBatchUpload = async (formData: FormData) => {
  await delay(400);
  const topic_id = String(formData.get("topic_id") ?? "");
  if (!topic_id) throwDetailError("topic_id missing");

  const newFiles: manageFile[] = [];
  for (const [key, value] of formData.entries()) {
    if (!key.startsWith("files")) continue;
    if (!(value instanceof File)) continue;
    newFiles.push({
      created_at: new Date().toISOString(),
      filename: value.name,
      page_count: 0,
      status: "等待解析",
      task_id: genId("task"),
      title: "",
    });
  }

  if (!state.files[topic_id]) state.files[topic_id] = [];
  state.files[topic_id] = [...state.files[topic_id]!, ...newFiles];
  saveState();

  newFiles.forEach((file) => {
    scheduleFileStatus(topic_id, file.task_id, [
      { status: "正在解析", delayMs: 1200 },
      { status: "可生成", delayMs: 1800 },
    ]);
  });

  return { data: { files: state.files[topic_id] ?? [] } };
};
