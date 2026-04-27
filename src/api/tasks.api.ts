import axios from "axios";
import type { Table3Data, OutcomeInfo } from "../types/topic";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const deleteTasks = (task_id: string) => {
  return apiClient.delete(`/tasks/${task_id}`, { params: { task_id } });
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
  return apiClient.post(`/tasks/${topic_id}/save_table1`, body, {
    params: { topic_id },
  });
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
  // to do: use
  return apiClient.post(`/tasks/${topic_id}/save_table2`, body, {
    params: { topic_id },
  });
};

export const postSaveTable3 = (task_id: string, body: { data: Table3Data }) => {
  return apiClient.post(`/tasks/${task_id}/save_table3`, body, {
    params: { task_id },
  });
};
