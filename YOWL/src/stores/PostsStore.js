import { defineStore } from "pinia";

export const usePostStore = defineStore("posts", {
  state: () => ({
    posts: [],
    selectedPost: null,
    isLoading: false,
    error: null
  }),

  getters: {
    sortedPosts: (state) => {
      return [...state.posts].sort((a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    },

    postsCount: (state) => state.posts.length
  },

  actions: {
    addPost(post) {
      this.posts.push(post);
    },

    updatePost(postId, updatedData) {
      const index = this.posts.findIndex(p => p._id === postId);
      if (index !== -1) {
        this.posts[index] = { ...this.posts[index], ...updatedData };
      }
    },

    deletePost(postId) {
      this.posts = this.posts.filter(p => p._id !== postId);
    },

    selectPost(post) {
      this.selectedPost = post;
    },

    addComment(postId, comment) {
      const post = this.posts.find(p => p._id === postId);
      if (post) {
        post.comments.push(comment);
      }
    }
  }
});
