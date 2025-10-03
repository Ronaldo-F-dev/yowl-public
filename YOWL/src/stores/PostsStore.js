import { defineStore } from "pinia";

export const usePostStore = defineStore("posts", {

  state: () =>({
    posts: [],
    selectedPost: null,
  }),
  actions: () => ({
    
  })
})
