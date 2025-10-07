import axios from "axios";

const token = localStorage.getItem('token');
const api = axios.create({
    baseURL: 'https://api-yowl.coding-academy.website/api/v1',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
})

export const usersServices = {
    async usersList() {
        try {
            const response = await api.get(`/users`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async userDetail(id) {
        try {
            const response = await api.delete(`/users/${id}`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async userUpdate(id) {
        try {
            const response = await api.put(`/users/${id}`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async userDelete(id) {
        try {
            const response = await api.delete(`/users/${id}?force=true`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    }
}