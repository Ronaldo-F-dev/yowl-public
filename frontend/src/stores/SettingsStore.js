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
        this.saveSettings();
      }
    },

    updatePrivacySetting(key, value) {
      if (key in this.privacy) {
        this.privacy[key] = value;
        this.saveSettings();
      }
    },

    updateDisplaySetting(key, value) {
      if (key in this.display) {
        this.display[key] = value;
        this.saveSettings();
      }
    },

    saveSettings() {
      const settings = {
        notifications: this.notifications,
        privacy: this.privacy,
        display: this.display
      };
      localStorage.setItem('userSettings', JSON.stringify(settings));
    },

    loadSettings() {
      const saved = localStorage.getItem('userSettings');
      if (saved) {
        const settings = JSON.parse(saved);
        this.notifications = settings.notifications || this.notifications;
        this.privacy = settings.privacy || this.privacy;
        this.display = settings.display || this.display;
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
      localStorage.removeItem('userSettings');
    },
  },
});
