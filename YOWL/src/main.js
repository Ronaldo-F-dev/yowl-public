import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { useUserStore } from './stores/UserStore'
import api from './services/api'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const token = localStorage.getItem('authToken')
if (token) {
  const userStore = useUserStore()
  api.get('/me')
    .then(({ data }) => {
      console.log('API Response:', data.data) 
      userStore.setCurrentUser({
        id: data.data.id,
        name: data.data.name,
        email: data.data.email,
        phone: data.data.phone,
        work: data.data.work,
        bio: data.data.bio,
        photo: data.data.photo,
        dateOfBirth: data.data.dateOfBirth
      })
    })
    .catch((error) => {
      console.error('Erreur chargement user:', error)
      localStorage.removeItem('authToken')
    })
}

app.mount('#app')
