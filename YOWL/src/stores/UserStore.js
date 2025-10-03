import { defineStore } from "pinia";

export const useUserStore = defineStore("users", {
  state: () => ({
    currentUser: null,
    isAuthenticated: false,

    friends: [],
    friendRequests: [],
    sentRequests: [],
    isLoading: false,
    error: null
  }),

  getters: {
    currentUserName: (state) => {
      return state.currentUser
        ? `${state.currentUser.firstName} ${state.currentUser.lastName}`
        : 'Utilisateur';
    },

    currentUserAvatar: (state) => {
      return state.currentUser?.photo || 'https://i.pravatar.cc/150?img=10';
    },

    friendsCount: (state) => state.friends.length,

    pendingRequestsCount: (state) => state.friendRequests.length,

    searchFriends: (state) => (searchTerm) => {
      if (!searchTerm) return state.friends;
      const term = searchTerm.toLowerCase();
      return state.friends.filter(friend =>
        friend.name.toLowerCase().includes(term)
      );
    },

    isFriend: (state) => (userId) => {
      return state.friends.some(friend => friend._id === userId);
    },

    hasPendingRequest: (state) => (userId) => {
      return state.friendRequests.some(req => req.user._id === userId) ||
             state.sentRequests.some(req => req._id === userId);
    }
  },

  actions: {

    setCurrentUser(user) {
      this.currentUser = user;
      this.isAuthenticated = true;
    },

    logout() {
      if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.friends = [];
        this.friendRequests = [];
        this.sentRequests = [];
        console.log('Utilisateur déconnecté - toutes les données ont été effacées');
      }
    },

    updateUser(userData) {
      if (this.currentUser) {
        this.currentUser = { ...this.currentUser, ...userData };
      }
    },


    async loadFriends() {
      this.isLoading = true;
      try {
        // const response = await api.getFriends()
        // this.friends = response.data;
        console.log('Chargement des amis...');
      } catch (error) {
        this.error = error.message;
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
      try {
        // await api.removeFriend(friendId)
        this.friends = this.friends.filter(f => f._id !== friendId);
        console.log('Ami retiré avec succès');
      } catch (error) {
        this.error = error.message;
        console.error('Erreur lors de la suppression de l\'ami:', error);
      } finally {
        this.isLoading = false;
      }
    },


    async acceptFriendRequest(requestId) {
      this.isLoading = true;
      try {
        const request = this.friendRequests.find(r => r._id === requestId);
        if (request) {
          // await api.acceptFriendRequest(requestId)
          this.addFriend(request.user);
          this.friendRequests = this.friendRequests.filter(r => r._id !== requestId);
          console.log('Demande d\'ami acceptée');
        }
      } catch (error) {
        this.error = error.message;
        console.error('Erreur lors de l\'acceptation:', error);
      } finally {
        this.isLoading = false;
      }
    },

    async rejectFriendRequest(requestId) {
      this.isLoading = true;
      try {
        // await api.rejectFriendRequest(requestId)
        this.friendRequests = this.friendRequests.filter(r => r._id !== requestId);
        console.log('Demande d\'ami refusée');
      } catch (error) {
        this.error = error.message;
        console.error('Erreur lors du refus:', error);
      } finally {
        this.isLoading = false;
      }
    },

    async sendFriendRequest(userId) {
      this.isLoading = true;
      try {
        // const response = await api.sendFriendRequest(userId)
        // this.sentRequests.push(response.data);
        console.log('Demande d\'ami envoyée à:', userId);
      } catch (error) {
        this.error = error.message;
        console.error('Erreur lors de l\'envoi de la demande:', error);
      } finally {
        this.isLoading = false;
      }
    },
  }
});
