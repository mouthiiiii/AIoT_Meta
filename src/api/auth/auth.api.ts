import { mockLogin, mockVerifyToken } from "../../mock/server";

export const postLogin = (body: { username: string; password: string }) => {
  return mockLogin(body.username, body.password);
};

export const postVerifytoken = (token: string) => {
  return mockVerifyToken(token);
};
