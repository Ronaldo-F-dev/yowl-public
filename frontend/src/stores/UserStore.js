import { defineStore } from "pinia";
import api from "@/services/api";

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
    currentUserName: (state) => {
      return state.currentUser
        ? `${state.currentUser.firstName} ${state.currentUser.lastName}`
        : "Utilisateur";
    },

    currentUserId: (state) => {
      return state.currentUser ? `${state.currentUser.id}` : null;
    },

    currentUserAvatar: (state) => {
      return state.currentUser?.photo || "https://i.pravatar.cc/150?img=10";
    },

    friendsCount: (state) => state.friends.length,

    pendingRequestsCount: (state) => state.friendRequests.length,

    searchUsers: (state) => (searchTerm) => {
      let filtered = state.users.filter(
        (user) =>
          user._id !== state.currentUser?.id &&
          !state.friends.some((friend) => friend._id === user._id) &&
          !state.friendRequests.some((req) => req.user._id === user._id) &&
          !state.sentRequests.some((req) => req.userId === user._id)
      );

      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter((user) => user.name.toLowerCase().includes(term));
      }
      return filtered;
    },

    searchFriends: (state) => (searchTerm) => {
      if (!searchTerm) return state.friends;
      const term = searchTerm.toLowerCase();
      return state.friends.filter((friend) => friend.name.toLowerCase().includes(term));
    },

    isFriend: (state) => (userId) => {
      return state.friends.some((friend) => friend._id === userId);
    },

    hasPendingRequest: (state) => (userId) => {
      return (
        state.friendRequests.some((req) => req.user._id === userId) ||
        state.sentRequests.some((req) => req.userId === userId)
      );
    },

    hasSentRequest: (state) => (userId) => {
      const localSentRequests = JSON.parse(localStorage.getItem("sentFriendRequests") || "[]");
      return (
        localSentRequests.includes(userId) ||
        state.sentRequests.some((req) => req.userId === userId)
      );
    },
  },

  actions: {
    initializeSentRequests() {
      const localSentRequests = JSON.parse(localStorage.getItem("sentFriendRequests") || "[]");
      this.sentRequests = localSentRequests.map((userId) => ({
        _id: `local-${userId}`,
        userId: userId,
        name: this.users.find((u) => u._id === userId)?.name || "Utilisateur",
      }));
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
          photo: users.photo || "https://i.pravatar.cc/150?img=10",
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
        photo: user.photo || "https://i.pravatar.cc/150?img=10",
        role: user.role || "Membre",
      };
      this.isAuthenticated = true;
//      console.log("User set:", this.currentUser);
    },

    async fetchCurrentUser() {
      const token = localStorage.getItem("authToken");
      if (!token) return;

      try {
        const { data } = await api.get("/me");
        this.setCurrentUser({
          id: data.data.id,
          name: data.data.name,
          email: data.data.email,
          phone: data.data.phone,
          work: data.data.work,
          bio: data.data.bio,
          photo: data.data.photo,
          dateOfBirth: data.data.dateOfBirth,
        });
      } catch (error) {
        localStorage.removeItem("authToken");
        this.currentUser = null;
        this.isAuthenticated = false;
      }
    },

    async logout() {
      if (confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("rememberEmail");
        localStorage.removeItem("rememberChecked");
        localStorage.removeItem("sentFriendRequests");
        this.currentUser = null;
        this.isAuthenticated = false;
        this.friends = [];
        this.friendRequests = [];
        this.sentRequests = [];

        const router = await import("@/router");
        router.default.push("/signIn");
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

//        console.log("Payload envoyé:", payload);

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
          photo: friend.photo || "https://i.pravatar.cc/150?img=10",
          email: friend.email,
          phone: friend.phone,
          bio: friend.bio,
          stats: {
            posts: friend.posts?.length || 0,
            friends: data.count || 0,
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
        this.friendRequests = data.data.map((req) => ({
          _id: req.id,
          user: {
            _id: req.sender?.id || req.user_id,
            name: req.sender?.name || req.name,
            work: req.sender?.work || req.work || "Membre",
            photo: req.sender?.photo || req.photo || "https://i.pravatar.cc/150?img=10",
            bio: req.sender?.bio || req.bio,
          },
          sentAt: new Date(req.created_at),
        }));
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
        const localSentRequests = JSON.parse(localStorage.getItem("sentFriendRequests") || "[]");
        const updatedRequests = localSentRequests.filter((id) => id !== friend._id);
        localStorage.setItem("sentFriendRequests", JSON.stringify(updatedRequests));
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
          const response = await api.post("/friends/request", {
            friend_id: request.user._id,
          });

          console.log("Réponse API friends/request:", response.data);

          if (response.data.success) {
            this.addFriend(request.user);
            this.friendRequests = this.friendRequests.filter((r) => r._id !== requestId);

            await Promise.all([this.loadFriends(), this.loadFriendRequests()]);

            console.log("Demande d'ami acceptée avec succès !");
          }
        }
      } catch (error) {
        console.error("Erreur lors de l'acceptation de la demande:", error);
        this.error =
          error.response?.data?.message || "Erreur lors de l'acceptation de la demande d'ami";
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
        await this.loadFriendRequests();
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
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
        this.sentRequests.push({
          _id: data.data?.id || Date.now(),
          userId: userId,
          name: this.users.find((u) => u._id === userId)?.name || "Utilisateur",
        });
        const localSentRequests = JSON.parse(localStorage.getItem("sentFriendRequests") || "[]");
        if (!localSentRequests.includes(userId)) {
          localSentRequests.push(userId);
          localStorage.setItem("sentFriendRequests", JSON.stringify(localSentRequests));
        }
      } catch (error) {
        this.error = error.response?.data?.message || error.message;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
