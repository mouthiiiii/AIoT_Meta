import type { RouteRecordRaw } from "vue-router";

export const publicRoutes: RouteRecordRaw[] = [
  {
    path: "/login",
    component: () => import("../layouts/AuthLayout.vue"),
    meta: { public: true },
    children: [
      {
        path: "",
        component: () => import("../views/Login.vue"),
      },
    ],
  },
];
