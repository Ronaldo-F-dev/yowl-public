<template>
  <div class="bg-gray-50 min-h-screen">
    <div class="flex h-screen">
      <div class="hidden lg:block w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-20">
        <SideBarLeft />
      </div>

      <div class="fixed top-0 left-64 right-80 z-40 hidden lg:block">
        <Header />
      </div>

      <div class="lg:hidden fixed top-0 left-0 right-0 z-40">
        <Header />
      </div>

      <div class="flex-1 flex flex-col bg-gray-50 lg:ml-64 lg:mr-80 lg:pt-16 pt-16">
        <div class="flex-1 flex bg-gray-50">
          <main class="flex-1 overflow-y-auto bg-gray-50 h-full">
            <div class="max-w-2xl mx-auto py-4 lg:py-6 px-4 space-y-4">
          <!-- Message recherche active -->
          <div v-if="postStore.searchQuery" class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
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
          <div v-if="postStore.hashtagFilter" class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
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

          <div v-if="loading" class="space-y-4">
            <div v-for="i in 3" :key="i" class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-pulse">
              <div class="flex items-start gap-3 mb-4">
                <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div class="flex-1">
                  <div class="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                  <div class="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
                <div class="w-6 h-6 bg-gray-200 rounded"></div>
              </div>
              <div class="space-y-2 mb-4">
                <div class="h-4 bg-gray-200 rounded w-full"></div>
                <div class="h-4 bg-gray-200 rounded w-3/4"></div>
                <div class="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <div class="flex gap-4">
                  <div class="h-8 w-16 bg-gray-200 rounded"></div>
                  <div class="h-8 w-20 bg-gray-200 rounded"></div>
                  <div class="h-8 w-16 bg-gray-200 rounded"></div>
                </div>
                <div class="h-8 w-8 bg-gray-200 rounded"></div>
              </div>
            </div>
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

          <TransitionGroup name="post" tag="div" class="space-y-4">
            <PostCard
              v-for="post in postStore.sortedPosts"
              :key="post._id"
              :post="post"
              class="post-item"
            />
          </TransitionGroup>
            </div>
          </main>

          <div class="hidden lg:block w-80 bg-white border-l border-gray-200 h-screen fixed right-0 top-0 z-20">
            <SidebarRight />
          </div>
        </div>
      </div>
    </div>

    <div class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div class="flex justify-around">
        <button class="flex flex-col items-center gap-1 p-2 text-purple-600">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
          </svg>
          <span class="text-xs font-medium">Accueil</span>
        </button>
        <button class="flex flex-col items-center gap-1 p-2 text-gray-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
          </svg>
          <span class="text-xs">Amis</span>
        </button>
        <button class="flex flex-col items-center gap-1 p-2 text-gray-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span class="text-xs">Paramètres</span>
        </button>
      </div>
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
  if (userStore.isAuthenticated) {
    await postStore.fetchPosts();
    await userStore.loadFriends();
    await userStore.loadFriendRequests();
    loading.value = false
  }
});
</script>

<style scoped>
.post-enter-active,
.post-leave-active {
  transition: all 0.3s ease;
}

.post-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.post-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.post-move {
  transition: transform 0.3s ease;
}

/* Animation pour les boutons */
.post-item :deep(button) {
  transition: all 0.2s ease;
}

.post-item :deep(button:hover) {
  transform: translateY(-1px);
}

/* Animation pour les likes */
.post-item :deep(button:active) {
  transform: scale(0.95);
}
</style>
