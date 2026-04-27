import type { ComputedRef } from "vue";

export type RegenerateType = "interventions" | "outcomes";

export type PicoData =
  | "interventions"
  | "methods"
  | "notes"
  | "outcomes"
  | "participants"
  | "title";

export type Judgment = "High" | "Some concerns" | "Low" | "";

export type RobAnswer = "Y" | "PY" | "PN" | "N" | "NI" | "NA";

export type DomainName = "D1" | "D2A" | "D2B" | "D3" | "D4" | "D5";

export interface TopicItem {
  topic_id: string;
  name: string;
  created_at: string;
}

export interface FileContent {
  name: string;
  date: string;
  status: string;
}

export interface Tag {
  title: string;
  description: string;
  exp?: string;
  ctrl?: string;
}

export interface Describe {
  title: string;
  detail: string;
  target: string;
  value?: Record<string, any>;
}

export interface Table {
  head: string[];
  body: Record<string, string>[];
}

export interface TableResponse {
  task_id: string;
  filename: string;
  created_at: string;
  "Author (year), country": string;
  basic_information: Record<string, string>;
  intervention_descriptions: Record<string, string>;
}

export interface TableResponse2 {
  task_id: string;
  filename: string;
  table2: Record<string, string>;
  outcome_abstract: Record<string, string>;
  outcomes: {
    outcome_name: string;
    exp_name: string;
    ctrl_name: string;
    exp: OutcomeInfo;
    control: OutcomeInfo;
  }[];
}

export interface InterventionDescription {
  expand: boolean;
  activePage: number;
  perPageItem: number;
  data: ComputedRef<Table>;
  totalPage: ComputedRef<number>;
  handlePage: (num: number) => void;
  toggleExpand: () => void;
  handleValueChange: (value: string, index: number, key: string) => void;
}

export interface Outcome {
  outcome_name: string;
  exp_name: string;
  ctrl_name: string;
  exp: OutcomeInfo[];
  control: OutcomeInfo[];
}

export interface OutcomeInfo {
  mean: string;
  sd_se: string;
  total: string;
}

export interface Studies {
  task_id: string;
  study_id: string;
  judgments: Record<string, Judgment>;
}

export interface Optional {
  comments: string;
  direction_reasoning: string;
  notes: string;
  possible_answers: {
    val: RobAnswer;
    color: "green" | "red" | "black";
  }[];
  predicted_direction: string;
  question_text: string;
}

export interface Domain {
  comments: string;
  notes: string;
  direction_reasoning: null;
  domain_id: string;
  domain_name: string;
  judgment_reasoning: string;
  predicted_direction: null;
  risk_judgment: Judgment;
  optional: Optional;
  signaling_questions: {
    comments: string;
    notes: string;
    evidence: {
      explanation: string;
      location: string;
      quote: string;
    };
    possible_answers: {
      val: RobAnswer;
      color: "green" | "red" | "black";
    }[];
    question_id: string;
    question_text: string;
    response: RobAnswer;
  }[];
}

export interface OverallRiskOfBias {
  direction_of_bias_optional: string;
  direction_reasoning: string;
  overall_judgement: Judgment;
  overall_rational_summary: string;
  comments: string;
  notes: string;
  optional: {
    comments: string;
    direction_reasoning: string;
    notes: string;
    possible_answers: {
      val: string;
      color: string;
    }[];
    predicted_direction: string;
  };
}

export interface Table3Data {
  task_id: string;
  author: string;
  year: string;
  created_at: string;
  filename: string;
  pico_data: Record<PicoData, string>;
  rob_data: {
    domains: Domain[];
    overall_risk_of_bias: OverallRiskOfBias;
  };
}
