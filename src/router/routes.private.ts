import type { RouteRecordRaw } from "vue-router";

export const privateRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("../layouts/MainLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        component: () => import("../views/Home.vue"),
      },
      {
        path: "manage",
        component: () => import("../views/Manage.vue"),
      },
      {
        path: "result",
        component: () => import("../views/Result.vue"),
        children: [
          {
            path: "",
            component: () => import("../views/result/Table_1.vue"),
          },
          {
            path: "table2",
            component: () => import("../views/result/Table_2.vue"),
          },
          {
            path: "table3",
            component: () => import("../views/result/Table_3.vue"),
          },
        ],
      },
    ],
  },
];
