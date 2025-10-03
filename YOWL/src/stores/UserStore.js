import { defineStore } from "pinia";

export const useUserStore = defineStore("users", {
  state: () => ({
    users: [],
    selectedUser: null,
    isAuthenticated: false
  }),

  getters: {
    currentUserName: (state) => {
      return state.selectedUser
        ? `${state.selectedUser.firstName} ${state.selectedUser.lastName}`
        : 'Utilisateur';
    },

    currentUserAvatar: (state) => {
      return state.selectedUser?.photo || '/default-avatar.png';
    }
  },

  actions: {
    setCurrentUser(user) {
      this.selectedUser = user;
      this.isAuthenticated = true;
    },

    logout() {
      this.selectedUser = null;
      this.isAuthenticated = false;
    },

    updateUser(userData) {
      if (this.selectedUser) {
        this.selectedUser = { ...this.selectedUser, ...userData };
      }
    }
  }
});
