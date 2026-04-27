import axios from "axios";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const postBatchUpload = (formData: FormData) => {
  return apiClient.post("/batch/upload", formData);
};
