import axios from "axios";

const token = localStorage.getItem('token');
const api = axios.create({
    baseURL: 'https://api-yowl.coding-academy.website/api/v1',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
})

export const postsServices = {
    async createPost(){
        try {
            const newPost = {
                id : 1,
                description : "string",
                link : URL,
                user_id : 1
            }
        }
        catch (error){
            console.error(error.message)
        }
    },

    async postsList() {
        try {
            const response = await api.get(`/posts`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async postDetail(id) {
        try {
            const response = await api.get(`/posts/${id}`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async postUpdate(id) {
        try {
            const response = await api.put(`/post/${id}`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    },

    async postDelete(id) {
        try {
            const response = await api.delete(`/post/${id}?force=true`)
            return response.date
        }
        catch (error) {
            console.error(error.message)
        }
    }
}