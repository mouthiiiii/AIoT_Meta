import { createRouter, createWebHashHistory } from "vue-router";
import { setupRouterGuards } from "./guard";
import { publicRoutes } from "./routes.public";
import { privateRoutes } from "./routes.private";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [...publicRoutes, ...privateRoutes],
});

setupRouterGuards(router);

export default router;
