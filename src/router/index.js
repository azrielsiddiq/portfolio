import { createWebHistory, createRouter } from "vue-router";

import MainLayouts from "../Layouts/MainLayouts.vue";
import Home from "../views/Home.vue";

const routes = [
  {
    path: "/",
    component: MainLayouts,
    children: [
      {
        path: "",
        component: Home,
        name: "Home",
        meta: {
          title: "Azriel",
        },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
