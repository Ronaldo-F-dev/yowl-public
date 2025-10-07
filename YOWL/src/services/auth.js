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

    async signUp(newUser) {
        try {
            /*const newUser = {
                id: 1,
                nom: "string",
                prenom: "string",
                telephone: "string",
                email: "string",
                password: "string",
                password_confirmation: "string",
                dateOfBirth : Date,
                work : "string"

            }*/
            const response = await api.post('/register', newUser)
            return response.data
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async signIn(credentials) {
        try {
            const response = await api.post('/login',credentials)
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
    }
}
