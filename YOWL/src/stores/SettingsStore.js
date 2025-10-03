import { defineStore } from "pinia";

export const useSettingsStore = defineStore("settings", {
  state: () => ({
    notifications: {
      email: true,
      push: true,
    },

    privacy: {
      profileVisibility: "public",
      showEmail: false,
      showPhone: false,
      allowMessages: "everyone",
    },

    display: {
      theme: "light",
      language: "fr",
    },
    isLoading: false,
    error: null,
  }),

  getters: {
    notificationsEnabled: (state) => state.notifications.email || state.notifications.push,
  },

  actions: {
    updateNotificationSetting(key, value) {
      if (key in this.notifications) {
        this.notifications[key] = value;
      }
    },

    updatePrivacySetting(key, value) {
      if (key in this.privacy) {
        this.privacy[key] = value;
      }
    },

    updateDisplaySetting(key, value) {
      if (key in this.display) {
        this.display[key] = value;
      }
    },

    resetToDefaults() {
      this.notifications = {
        email: true,
        push: true,
      };
      this.privacy = {
        profileVisibility: "public",
        showEmail: false,
        showPhone: false,
        allowMessages: "everyone",
      };
      this.display = {
        theme: "light",
        language: "fr",
      };
    },
  },
});
