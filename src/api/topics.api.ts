import axios from "axios";
import type { RegenerateType } from "../types/topic";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const getTopics = () => {
  return apiClient.get(`/topics`);
};

export const postTopics = (name: string) => {
  return apiClient.post(`/topics`, { name });
};

export const deleteTopics = (topic_id: string) => {
  return apiClient.delete(`/topics/${topic_id}`, {
    params: { topic_id },
  });
};

export const getTopicsDetail = (topic_id: string) => {
  return apiClient.get(`/topics/${topic_id}/details`, {
    params: { topic_id },
  });
};

export const getDefaultInterventions = (topic_id: string) => {
  return apiClient.get(`/topics/${topic_id}/get_default_interventions`);
};

export const postTopicsInterventions = (
  topic_id: string,
  title: string,
  description: string,
) => {
  return apiClient.post(
    `/topics/${topic_id}/interventions`,
    {
      title,
      description,
    },
    {
      params: {
        topic_id,
      },
    },
  );
};

export const patchTopicsInterventions = (
  topic_id: string,
  title: string,
  description: string,
) => {
  return apiClient.patch(
    `/topics/${topic_id}/interventions`,
    {
      title,
      description,
    },
    { params: { topic_id, title } },
  );
};

export const deleteTopicsInterventions = (topic_id: string, title: string) => {
  return apiClient.delete(`/topics/${topic_id}/interventions`, {
    params: { topic_id, title },
  });
};

export const postTopicsOutcomes = (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  return apiClient.post(
    `/topics/${topic_id}/outcomes`,
    {
      title,
      description,
      exp: exp ?? "",
      ctrl: ctrl ?? "",
    },
    {
      params: { topic_id, title },
    },
  );
};

export const deleteTopicsOutcomes = (
  topic_id: string,
  title: string,
  include_table2_result?: boolean,
) => {
  return apiClient.delete(`/topics/${topic_id}/outcomes`, {
    params: {
      topic_id,
      title,
      include_table2_result: include_table2_result ?? false,
    },
  });
};

export const patchTopicsOutcomes = (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  return apiClient.patch(
    `/topics/${topic_id}/outcomes`,
    {
      title,
      description,
      exp: exp ?? "",
      ctrl: ctrl ?? "",
    },
    {
      params: { topic_id, title },
    },
  );
};

export const getTopicsResultsTable1 = (topic_id: string) => {
  // Author (year), country 參數手動填入
  return apiClient.get(`/topics/${topic_id}/results/table1`, {
    params: { topic_id },
  });
};

export const getTopicsResultsTable2 = (topic_id: string) => {
  return apiClient.get(`/topics/${topic_id}/results/table2`, {
    params: { topic_id },
  });
};

export const getTopicsResultsTable3 = (topic_id: string, task_id?: string) => {
  return apiClient.get(`/topics/${topic_id}/results/table3`, {
    params: { topic_id, task_id },
  });
};

export const postTopicsRegenerateAll = (
  topic_id: string,
  regenerate_type: RegenerateType,
) => {
  return apiClient.post(`/topics/${topic_id}/regenerate_all`, {
    params: { topic_id, regenerate_type },
  });
};

export const getTopicsExport = (topic_id: string) => {
  return apiClient.get(`/topics/${topic_id}/export`, {
    params: { topic_id },
    responseType: "blob",
  });
};

export const postTopicsAnalyze = (topic_id: string) => {
  return apiClient.post(`/topics/${topic_id}/analyze`, {
    params: topic_id,
  });
};
