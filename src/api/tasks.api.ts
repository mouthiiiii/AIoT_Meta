import type { Table3Data, OutcomeInfo } from "../types/topic";
import {
  mockDeleteTasks,
  mockPostSaveTable1,
  mockPostSaveTable2,
  mockPostSaveTable3,
} from "../mock/server";

export const deleteTasks = (task_id: string) => {
  return mockDeleteTasks(task_id);
};

export const postSaveTable1 = (
  topic_id: string,
  body: {
    data: {
      "Author (year), country": string;
      basic_information: Record<string, string>;
      intervention_descriptions: Record<string, string>;
    }[];
  },
) => {
  return mockPostSaveTable1(topic_id, body);
};

export const postSaveTable2 = (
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
  return mockPostSaveTable2(topic_id, body);
};

export const postSaveTable3 = (task_id: string, body: { data: Table3Data }) => {
  return mockPostSaveTable3(task_id, body);
};
