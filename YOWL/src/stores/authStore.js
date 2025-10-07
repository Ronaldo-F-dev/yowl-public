import { authServices } from "@/services/auth";
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: null,
        user: null,
        loading: false,
        error: null
    }),

    getters: {
        isAuthenticated: (state) => !!state.token
    },

    actions: {
        async login(email, password) {
            this.loading = true
            try {
                const data = await authServices.login(email, password)
                this.token = data.token

                this.error = null
            } 
            catch (err) {
                this.error = err.response?.data?.message || 'Erreur de connexion'
                console.error('authStore.login error', err)
            } 
            finally {
                this.loading = false
            }
        },

        logout() {
            this.token = null
            this.user = null
            this.error = null
        }
    },

    persist: true
})