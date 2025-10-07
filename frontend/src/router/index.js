
import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Friends from "@/views/FriendsView.vue";
import Settings from "@/views/SettingsView.vue"

import SignUp from '@/views/signUp.vue'
import SignIn from '@/views/signIn.vue'
import resetPassword from '@/views/resetPassword.vue'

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
                            
    {
      path:'/signUp',
      name:'signUp', 
      component: SignUp
    },
                            
    {
      path: '/signIn',
      name: 'signIn',
      component: SignIn
    },
    
    {
      path: '/resetPassword',
      name: 'resetPassword',
      component: resetPassword
    }
  ],
});

export default router;
