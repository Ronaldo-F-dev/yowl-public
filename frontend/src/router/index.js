import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Friends from "@/views/FriendsView.vue";
import Settings from "@/views/SettingsView.vue";

import SignUp from "@/views/signUp.vue";
import SignIn from "@/views/signIn.vue";
import resetPassword from "@/views/resetPassword.vue";

function isAuthenticated() {
  return localStorage.getItem("authToken") !== null;
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
      meta: { requiresAuth: true },
    },

    {
      path: "/friends",
      name: "Friends",
      component: Friends,
      meta: { requiresAuth: true },
    },

    {
      path: "/settings",
      name: "Settings",
      component: Settings,
      meta: { requiresAuth: true },
    },

    {
      path: "/signUp",
      name: "signUp",
      component: SignUp,
    },

    {
      path: "/signIn",
      name: "signIn",
      component: SignIn,
    },

    {
      path: "/resetPassword",
      name: "resetPassword",
      component: resetPassword,
    },
  ],
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next("/signIn");
  } else if (to.name === "signIn" && isAuthenticated()) {
    next("/");
  } else {
    next();
  }
});

export default router;
