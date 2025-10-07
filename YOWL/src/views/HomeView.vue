<template>
  <div class="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 h-screen">
    <Header />
    <div class="flex h-[calc(100vh-77px)]">
      <SideBarLeft />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-2xl mx-auto py-6 px-4 space-y-4">
          <!-- Message recherche active -->
          <div v-if="postStore.searchQuery" class="bg-white rounded-2xl shadow-sm p-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <svg
                  class="w-5 h-5 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
                <p class="text-sm">
                  <span class="text-gray-600">Recherche :</span>
                  <span class="font-semibold text-purple-600 ml-1"
                    >"{{ postStore.searchQuery }}"</span
                  >
                  <span class="text-gray-500 ml-2"
                    >({{ postStore.sortedPosts.length }} résultat{{
                      postStore.sortedPosts.length > 1 ? "s" : ""
                    }})</span
                  >
                </p>
              </div>
              <button
                @click="postStore.clearSearchQuery()"
                class="text-gray-400 hover:text-gray-600 transition"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Message filtre #tag actif -->
          <div v-if="postStore.hashtagFilter" class="bg-white rounded-2xl shadow-sm p-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <svg
                  class="w-5 h-5 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  ></path>
                </svg>
                <p class="text-sm">
                  <span class="text-gray-600">Posts avec</span>
                  <span class="font-semibold text-purple-600 ml-1">{{
                    postStore.hashtagFilter
                  }}</span>
                  <span class="text-gray-500 ml-2"
                    >({{ postStore.filteredPostsCount }} résultat{{
                      postStore.filteredPostsCount > 1 ? "s" : ""
                    }})</span
                  >
                </p>
              </div>
              <button
                @click="postStore.clearHashtagFilter()"
                class="text-gray-400 hover:text-gray-600 transition"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <div v-if="loading" class="flex flex-col items-center justify-center py-20">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <p class="text-gray-500 text-lg">Chargement des posts...</p>
          </div>

          <div v-if="postStore.sortedPosts.length === 0 && postStore.isLoading === false" class="text-center py-12 text-gray-500">
            <p class="text-lg">
              {{
                postStore.searchQuery
                  ? "Aucun post trouvé"
                  : postStore.hashtagFilter
                  ? "Aucun post avec ce hashtag"
                  : "Aucun post pour le moment"
              }}
            </p>
            <p class="text-sm mt-2">
              {{
                postStore.searchQuery
                  ? "Essayez une autre recherche"
                  : postStore.hashtagFilter
                  ? "Essayez un autre hashtag"
                  : "Soyez le premier à partager quelque chose !"
              }}
            </p>
          </div>

          <PostCard v-for="post in postStore.sortedPosts" :key="post._id" :post="post" />
        </div>
      </main>

      <SidebarRight />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import PostCard from "@/components/PostCard.vue";
import { usePostStore } from "@/stores/PostsStore";
import { useUserStore } from "@/stores/UserStore";

const postStore = usePostStore();
const userStore = useUserStore();

const loading = ref(true);

onMounted(async () => {
  await postStore.fetchPosts();
  loading.value = false
  if (userStore.isAuthenticated) {
    await userStore.loadFriends();
    await userStore.loadFriendRequests();
  }
});
</script>
