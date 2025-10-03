import { defineStore } from "pinia";

export const useUserStore = defineStore("users", {

  state: () =>({
    users: [],
    selectedUser: null,
  }),
  actions: () => ({

  })
})
