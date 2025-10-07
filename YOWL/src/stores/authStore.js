/*import { defineStore } from 'pinia'
import axios from 'axios';
import { ref, onMounted } from "vue";
import router from "@/router";

export const useAuthStore = defineStore('auth', {

    async sanitizeInput(input) {
        // Empêche XSS ou code injection simple
        return input.replace(/[<>"'`;(){}]/g, "");
    },

    async validateNom(nom) {
        const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
        return regex.test(nom);
    },

    async validatePrenom(prenom) {
        const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
        return regex.test(prenom);
    },

    async validateWork(work) {
        const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
        return regex.test(work);
    },

    async validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    async signUp() {

        const nom = ref("");
        const prenom = ref("");
        const work = ref("");
        //const telephone = ref("");
        const email = ref("");
        const password = ref("");
        const password_confirmation = ref("");
        const dateOfBirth = ref("");
        const errors = ref({});

        //errors.value = {};

        const cleanNom = sanitizeInput(nom.value);
        const cleanPrenom = sanitizeInput(prenom.value);
        //const cleanTelephone = sanitizeInput(telephone.value);
        const cleanWork = sanitizeInput(work.value);
        const cleanEmail = sanitizeInput(email.value);
        const cleanPassword = sanitizeInput(password.value);
        const cleanPassword_confirmation = sanitizeInput(password_confirmation.value);

        if (!validateEmail(cleanEmail)) {
            errors.value.email = "Email invalide.";
        }

        if (cleanPassword.length < 8) {
            errors.value.password = "Le mot de passe doit contenir au moins 8 caractères.";
        }

        if (cleanPassword_confirmation !== cleanPassword) {
            errors.value.password = "Les mots de passe ne sont pas conformes";
        }

        const birth = new Date(dateOfBirth.value);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        if (today < new Date(birth.setFullYear(today.getFullYear()))) {
            age--;
        }

        if (age < 13 || age > 35) {
            errors.value.dateOfBirth = "Vous ne remplissez pas les conditions pour accéder à ce site.";
        }

        else if ((Object.keys(errors.value).length === 0) && (validateEmail(cleanEmail)) && (validateNom(cleanNom)) && (validatePrenom(cleanPrenom)) && (validateWork(cleanWork))) {

            const newUser = {
                email: cleanEmail,
                password: cleanPassword,
                password_confirmation: cleanPassword_confirmation,
                name: cleanNom + " " + cleanPrenom,
                work: cleanWork,
                dateOfBirth: dateOfBirth.value,
            }

            const api = axios.create({
                baseURL: 'https://api-yowl.coding-academy.website/api/v1',
                headers: {
                    //'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            const req = await api.post('/register', newUser);

            console.log(req.data);

            alert("Inscription reussie !");

            nom ="",
            prenom = "";
            work = "";
            telephone = "";
            email = "";
            password = "";
            password_confirmation = "";
            dateOfBirth = "";
        }
        return { sanitizeInput, validateNom, validatePrenom, validateWork, validateEmail, Inscription },
    },

    async signIn() {

        const email = ref("");
        const password = ref("");
        const remember = ref(false);
        const errors = ref({});
        const loading = ref(false);

        errors.value = {};
        loading.value = true;

        const cleanEmail = sanitizeInput(email.value.trim());
        const cleanPassword = sanitizeInput(password.value.trim());

        if (!validateEmail(cleanEmail)) {
            errors.value.email = "Email invalide.";
        }
        if (cleanPassword.length < 8) {
            errors.value.password = "Le mot de passe doit contenir au moins 8 caractères.";
        }

        if (Object.keys(errors.value).length > 0) {
            loading.value = false;
            return;
        }

        try {
            const response = await axios.post("https://api-yowl.coding-academy.website/api/v1/login", {
                email: cleanEmail,
                password: cleanPassword,
            });

            if (response.data?.token) {
                if (remember.value) {
                    localStorage.setItem("userToken", response.data.token);
                    localStorage.setItem("rememberEmail", cleanEmail);
                    localStorage.setItem("rememberChecked", true);
                }
                else {
                    sessionStorage.setItem("userToken", response.data.token);
                    localStorage.removeItem("rememberEmail");
                    localStorage.removeItem("rememberChecked");
                }

                router.push("/HomeView");
            }
            else if (response.data?.error === "invalid_credentials") {
                errors.value.general = "Email ou mot de passe incorrect.";
            }
            else {
                throw new Error("Réponse du serveur invalide.");
            }
        }
        catch (error) {
            console.error("Erreur de connexion :", error);

            if (error.response) {
                const status = error.response.status;
                if (status === 401) {
                    errors.value.general = "Email ou mot de passe incorrect.";
                } else if (status === 404) {
                    errors.value.general = "Compte introuvable. Veuillez vous inscrire.";
                } else {
                    errors.value.general = error.response.data?.message || "Erreur serveur.";
                }
            } else {
                errors.value.general = "Impossible de se connecter au serveur.";
            }
        }
        finally {
            loading.value = false;
        }


        onMounted(() => {
            const savedEmail = localStorage.getItem("rememberEmail");
            const wasChecked = localStorage.getItem("rememberChecked");

            if (savedEmail && wasChecked) {
                email.value = savedEmail;
                remember.value = true;
            }
        });
    }
})

/*state: () => ({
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

persist: true*/