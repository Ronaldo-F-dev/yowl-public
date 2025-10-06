import axios from "axios";

const token = localStorage.getItem('token');
const api = axios.create({
    baseURL: 'http://localhost:8000/api/v1',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
})

export const authServices = {

    async signUp() {
        try {
            const newUser = {
                id: 1,
                nom: "string",
                prénom: "string",
                dateOfBirth: "date",
                téléphone: "string",
                email: "string",
                password: "string",
                password_confirmation: "string",
                dateOfBirth : Date,
                work : "string"

            }
            const response = await api.post("/register", newUser)
            return response.data
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async signIn() {
        try {
            const userSignIn = {
                email: "string",
                password: "string"
            }
            const response = await api.post(`/login`)
            return response.data
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async userConnected() {
        try {
            const response = await api.get('/me')
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },
}