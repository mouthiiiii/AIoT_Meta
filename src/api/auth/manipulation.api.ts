import axios from "axios";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const getListPaper = (params: { topic_id: string }) => {
  return apiClient.get(`/topics/${params.topic_id}/export`, { params });
};
