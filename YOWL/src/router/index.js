import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Friends from "@/views/FriendsView.vue";
import Settings from "@/views/SettingsView.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },

    {
      path: "/friends",
      name: "Friends",
      component: Friends,
    },

    {
      path: "/settings",
      name: "Settings",
      component: Settings,
    },
  ],
});

export default router;
