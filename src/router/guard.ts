import type { Router } from "vue-router";
import { useAuthStore } from "../stores/auth";

export const setupRouterGuards = (router: Router) => {
  router.beforeEach(async (to) => {
    const auth = useAuthStore();
    await auth.verifyToken();

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
      return {
        path: "/login",
        query: { redirect: to.fullPath },
      };
    }

    if (to.path === "/login" && auth.isLoggedIn) {
      return "/";
    }
  });
};
