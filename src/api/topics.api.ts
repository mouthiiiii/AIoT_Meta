import type { RegenerateType } from "../types/topic";
import {
  mockDeleteTopics,
  mockDeleteTopicsInterventions,
  mockDeleteTopicsOutcomes,
  mockGetDefaultInterventions,
  mockGetTopics,
  mockGetTopicsDetail,
  mockGetTopicsExport,
  mockGetTopicsResultsTable1,
  mockGetTopicsResultsTable2,
  mockGetTopicsResultsTable3,
  mockPatchTopicsInterventions,
  mockPatchTopicsOutcomes,
  mockPostTopics,
  mockPostTopicsAnalyze,
  mockPostTopicsInterventions,
  mockPostTopicsOutcomes,
  mockPostTopicsRegenerateAll,
} from "../mock/server";

export const getTopics = () => {
  return mockGetTopics();
};

export const postTopics = (name: string) => {
  return mockPostTopics(name);
};

export const deleteTopics = (topic_id: string) => {
  return mockDeleteTopics(topic_id);
};

export const getTopicsDetail = (topic_id: string) => {
  return mockGetTopicsDetail(topic_id);
};

export const getDefaultInterventions = (topic_id: string) => {
  return mockGetDefaultInterventions(topic_id);
};

export const postTopicsInterventions = (
  topic_id: string,
  title: string,
  description: string,
) => {
  return mockPostTopicsInterventions(topic_id, title, description);
};

export const patchTopicsInterventions = (
  topic_id: string,
  title: string,
  description: string,
) => {
  return mockPatchTopicsInterventions(topic_id, title, description);
};

export const deleteTopicsInterventions = (topic_id: string, title: string) => {
  return mockDeleteTopicsInterventions(topic_id, title);
};

export const postTopicsOutcomes = (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  return mockPostTopicsOutcomes(topic_id, title, description, exp, ctrl);
};

export const deleteTopicsOutcomes = (
  topic_id: string,
  title: string,
  include_table2_result?: boolean,
) => {
  return mockDeleteTopicsOutcomes(topic_id, title, include_table2_result ?? false);
};

export const patchTopicsOutcomes = (
  topic_id: string,
  title: string,
  description: string,
  exp?: string,
  ctrl?: string,
) => {
  return mockPatchTopicsOutcomes(topic_id, title, description, exp, ctrl);
};

export const getTopicsResultsTable1 = (topic_id: string) => {
  return mockGetTopicsResultsTable1(topic_id);
};

export const getTopicsResultsTable2 = (topic_id: string) => {
  return mockGetTopicsResultsTable2(topic_id);
};

export const getTopicsResultsTable3 = (
  topic_id: string,
  task_id?: string,
): Promise<{ data: any }> => {
  return mockGetTopicsResultsTable3(topic_id, task_id);
};

export const postTopicsRegenerateAll = (
  topic_id: string,
  regenerate_type: RegenerateType,
) => {
  return mockPostTopicsRegenerateAll(topic_id, regenerate_type);
};

export const getTopicsExport = (topic_id: string) => {
  return mockGetTopicsExport(topic_id);
};

export const postTopicsAnalyze = (topic_id: string) => {
  return mockPostTopicsAnalyze(topic_id);
};
