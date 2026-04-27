import axios from "axios";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const getTopicsFiles = (topic_id: string) => {
  return apiClient.get(`/topics/${topic_id}/files`, {
    params: { topic_id },
  });
};
