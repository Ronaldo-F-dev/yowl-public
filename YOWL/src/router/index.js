import { createRouter, createWebHistory } from 'vue-router'
import SignUp from '@/views/signUp.vue'
import SignIn from '@/views/signIn.vue'
import resetPassword from '@/views/resetPassword.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'HomeView', component: HomeView},
    {path:'/signUp', name:'signUp', component: SignUp},
    {path: '/signIn', name: 'signIn', component: SignIn},
    {path: '/resetPassword', name: 'resetPassword', component: resetPassword}
  ],
})

export default router