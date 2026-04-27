import { defineStore } from "pinia";
import { postLogin, postVerifytoken } from "../api/auth/auth.api";

export const useAuthStore = defineStore("auth", {
  state: (): {
    isLoggedIn: boolean;
  } => ({
    isLoggedIn: true,
  }),
  actions: {
    async login(
      username: string,
      password: string,
      sucCallBack?: () => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await postLogin({ username, password });
        localStorage.setItem("access-token", res.data.token);
        if (sucCallBack) sucCallBack();
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async verifyToken() {
      const access_token = localStorage.getItem("access-token") ?? "";
      console.log(access_token);
      try {
        const res = await postVerifytoken(access_token);
        console.log(res.data);
        this.setLoggedIn(true);
      } catch (error) {
        console.error(error);
        this.setLoggedIn(false);
        localStorage.clear();
      }
    },
    setLoggedIn(status: boolean) {
      this.isLoggedIn = status;
    },
  },
});
