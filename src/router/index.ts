import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "menu",
      component: () => import("@/views/MenuView.vue"),
    },
    {
      path: "/setup",
      name: "setup",
      component: () => import("@/views/SetupView.vue"),
    },
    {
      path: "/play/receptionist",
      name: "receptionist",
      component: () => import("@/views/ReceptionistView.vue"),
    },
    {
      path: "/play/customer",
      name: "customer",
      component: () => import("@/views/CustomerView.vue"),
    },
    {
      path: "/report",
      name: "report",
      component: () => import("@/views/ReportView.vue"),
    },
    {
      path: "/teacher/login",
      name: "teacher-login",
      component: () => import("@/views/TeacherLoginView.vue"),
    },
    {
      path: "/teacher",
      name: "teacher-dashboard",
      component: () => import("@/views/TeacherDashboardView.vue"),
      meta: { requiresTeacher: true },
    },
  ],
});

export default router;
