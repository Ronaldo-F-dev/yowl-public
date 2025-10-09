import { defineStore } from "pinia";
import api from "@/services/api";
import { toRaw } from "vue";

export const useUserStore = defineStore("users", {
  state: () => ({
    users: [],
    currentUser: null,
    isAuthenticated: false,

    friends: [],
    friendRequests: [],
    sentRequests: [],
    isLoading: false,
    error: null,
  }),

  getters: {
      //admin
    isAdmin: (state)=> state.currentUser?.role === 'admin',

    currentUserName: (state) => {
      return state.currentUser
        ? `${state.currentUser.firstName} ${state.currentUser.lastName}`
        : "Utilisateur";
    },

    currentUserId: (state) => {
      return state.currentUser ? `${state.currentUser.id}` : null;
    },

    currentUserAvatar: (state) => {
      return state.currentUser?.photo;
    },

    friendsCount: (state) => state.friends.length,

    pendingRequestsCount: (state) => state.friendRequests.length,


    searchFriends: (state) => (searchTerm) => {
      if (!searchTerm) return state.friends;
      const term = searchTerm.toLowerCase();
      return state.friends.filter((friend) => friend.name.toLowerCase().includes(term));
    },
    searchUsers: (state) => (searchTerm) => {
      const friends = toRaw(state.friends)
      const valfriends = Object.values(friends)
      const id = []
      valfriends.forEach((element) => id.unshift(element["_id"]))

      if (!searchTerm) {
        return state.users.filter((user)=> !id.includes(user._id));
      }
      const term = searchTerm.toLowerCase();
      return state.users.filter((user) => user.name.toLowerCase().includes(term)).filter((user)=> !id.includes(user._id));
    },

    isFriend: (state) => (userId) => {
      return state.friends.some((friend) => friend._id === userId);
    },

    hasPendingRequest: (state) => (userId) => {
      return (
        state.friendRequests.some((req) => req.user._id === userId) ||
        state.sentRequests.some((req) => req._id === userId)
      );
    },
  },

  actions: {
    initializeAuth() {
      const token = localStorage.getItem("authToken") || sessionStorage.getItem("authToken");
      if (token) {
        this.isAuthenticated = true;
        return true;
      }
      return false;
    },

    async fetchUsers() {
      this.isLoading = true;
      this.error = null;
      try {
        const { data } = await api.get("/users");
        this.users = data.data.map((users) => ({
          _id: users.id,
          name: users.name,
          work: users.work || "Membre",
          photo: users.photo,
          email: users.email,
          phone: users.phone,
          bio: users.bio,
          stats: {
            posts: users.posts?.length || 0,
            friends: data.count || 0,
            likes: 0,
          },
        }));
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors du chargement des utilisateurs:", error);
      } finally {
        this.isLoading = false;
      }
    },
    setCurrentUser(user) {
      this.currentUser = {
        id: user.id,
        firstName: user.firstName || user.name?.split(" ")[0] || "Utilisateur",
        lastName: user.lastName || user.name?.split(" ")[1] || "",
        email: user.email,
        phone: user.phone || "",
        work: user.work || "Membre",
        bio: user.bio || "",
        photo: user.photo,
        role: user.role || "Membre",
      };
      this.isAuthenticated = true;
      console.log("User set:", this.currentUser);
    },

    async fetchCurrentUser() {
      const token = localStorage.getItem("authToken");
      if (token) {
        await api
          .get("/me")
          .then(({ data }) => {
            console.log("API Response:", data.data);
            this.setCurrentUser({
              id: data.data.id,
              name: data.data.name,
              email: data.data.email,
              phone: data.data.phone,
              work: data.data.work,
              bio: data.data.bio,
              photo: data.data.photo,
              dateOfBirth: data.data.dateOfBirth,
              role: data.data.role

            });
          })
          .catch((error) => {
            console.error("Erreur chargement user:", error);
            localStorage.removeItem("authToken");
          });
      }
    },

    async logout() {
      if (confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("authToken");
        this.currentUser = null;
        this.isAuthenticated = false;
        this.friends = [];
        this.friendRequests = [];
        this.sentRequests = [];

        window.location.href = "/Signin";
      }
    },

    async updateUser(userData) {
      this.isLoading = true;
      this.error = null;
      try {
        const payload = {
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          work: userData.work || "",
        };

        if (userData.photo && !userData.photo.startsWith("data:")) {
          payload.photo = userData.photo;
        }

        console.log("Payload envoyé:", payload);

        const { data } = await api.put(`/users/${this.currentUser.id}`, payload);

        this.currentUser = {
          ...this.currentUser,
          firstName: data.data.name.split(" ")[0],
          lastName: data.data.name.split(" ")[1] || "",
          email: data.data.email,
          work: data.data.work,
          photo: data.data.photo,
        };
      } catch (error) {
        console.error("Erreur complète:", error.response?.data);
        this.error = error.response?.data?.message || error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    async loadFriends() {
      this.isLoading = true;
      this.error = null;
      try {
        const { data } = await api.get("/friends");
        this.friends = data.data.map((friend) => ({
          _id: friend.id,
          name: friend.name,
          work: friend.work || "Membre",
          photo: friend.photo,
          email: friend.email,
          phone: friend.phone,
          bio: friend.bio,
          stats: {
            posts: friend.posts?.length || 0,
            friends: data.data.count || 0,
          },
        }));
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors du chargement des amis:", error);
      } finally {
        this.isLoading = false;
      }
    },

    async loadFriendRequests() {
      this.isLoading = true;
      this.error = null;
      try {
        const { data } = await api.get("/friends/pending");
        console.log("API Response for friend requests:", data); // Debug log
        this.friendRequests = data.data
          .map((req) => {
            // Vérification de sécurité pour éviter les erreurs
            if (!req.sender) {
              console.warn("Demande d'ami sans sender:", req);
              return null;
            }
            return {
              _id: req.id,
              user: {
                _id: req.sender.id,
                name: req.sender.name,
                work: req.sender.work || "Membre",
                photo: req.sender.photo,
                bio: req.sender.bio,
              },
              sentAt: new Date(req.created_at),
            };
          })
          .filter(Boolean); // Supprime les entrées null
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors du chargement des demandes:", error);
      } finally {
        this.isLoading = false;
      }
    },

    addFriend(friend) {
      if (!this.isFriend(friend._id)) {
        this.friends.push(friend);
      }
    },

    async removeFriend(friendId) {
      this.isLoading = true;
      this.error = null;
      try {
        await api.delete(`/friends/${friendId}`);
        this.friends = this.friends.filter((f) => f._id !== friendId);
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors de la suppression de l'ami:", error);
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    async acceptFriendRequest(requestId) {
      this.isLoading = true;
      this.error = null;
      try {
        const request = this.friendRequests.find((r) => r._id === requestId);
        if (request) {
          await api.post(`/friends/accept/${requestId}`);
          this.addFriend(request.user);
          this.friendRequests = this.friendRequests.filter((r) => r._id !== requestId);
        }
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors de l'acceptation:", error);
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    async rejectFriendRequest(requestId) {
      this.isLoading = true;
      this.error = null;
      try {
        await api.post(`/friends/reject/${requestId}`);
        this.friendRequests = this.friendRequests.filter((r) => r._id !== requestId);
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        console.error("Erreur lors du refus:", error);
        throw error;
      } finally {
        this.isLoading = false;
      }
    },

    async sendFriendRequest(userId) {
      this.isLoading = true;
      this.error = null;
      try {
        const { data } = await api.post("/friends/request", { friend_id: userId });
        this.sentRequests.push(data.data);
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        if(error.response?.data?.message === "Vous avez déjà envoyé une demande d'ami à cet utilisateur.")
        {
          alert("Demande d'ami déjà envoyée")
        }
        console.error("Erreur lors de l'envoi de la demande:", error);
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
  persist: {
    key: "users",
    paths: ["currentUser"],
  },
});
