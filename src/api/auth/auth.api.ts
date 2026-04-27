import axios from "axios";

const BASE_URL = import.meta.env.VITE_BUILD;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const postLogin = (body: { username: string; password: string }) => {
  return apiClient.post("/login", body);
};

export const postVerifytoken = (token: string) => {
  return axios
    .create({
      baseURL: BASE_URL,
      headers: {
        authorization: "Bearer " + token,
      },
    })
    .post("/login/verify");
};
