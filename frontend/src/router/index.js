
import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/HomeView.vue";
import Friends from "@/views/FriendsView.vue";
import Settings from "@/views/SettingsView.vue"

import SignUp from '@/views/SignUp.vue'
import SignIn from '@/views/SignIn.vue'
import ResetPassword from '@/views/ResetPassword.vue'
import { useUserStore } from '@/stores/UserStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
      meta: { requiresAuth: true }
    },

    {
      path: "/home",
      name: "HomePage",
      component: Home,
      meta: { requiresAuth: true }
    },

    {
      path: "/friends",
      name: "Friends",
      component: Friends,
      meta: { requiresAuth: true }
    },

    {
      path: "/settings",
      name: "Settings",
      component: Settings,
      meta: { requiresAuth: true }
    },
                            
    {
      path:'/signup',
      name:'signUp', 
      component: SignUp,
      meta: { requiresGuest: true }
    },
                            
    {
      path: '/signin',
      name: 'signIn',
      component: SignIn,
      meta: { requiresGuest: true }
    },
    
    {
      path: '/resetpassword',
      name: 'resetPassword',
      component: ResetPassword,
      meta: { requiresGuest: true }
    }
  ],
});

// Guard d'authentification
router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
  
  if (to.meta.requiresAuth) {
    if (!token) {
      next('/signin')
      return
    }
    
    if (!userStore.isAuthenticated) {
      setTimeout(() => {
        if (!userStore.isAuthenticated) {
          next('/signin')
        } else {
          next()
        }
      }, 100)
      return
    }
  }
  
  if (to.meta.requiresGuest) {
    if (token && userStore.isAuthenticated) {
      next('/')
      return
    }
  }
  
  next()
})

export default router;
