<template>
  <aside class="h-screen bg-white flex flex-col">
    <div class="p-4.5 border-b border-gray-200">
      <div class="flex items-center">
        <img src="/src/assets/Logo YOWL.png" alt="YOWL" class="h-10 w-auto" />
      </div>
    </div>

    <nav class="flex-1 p-4 space-y-2">
      <button
        @click="navigateTo('/')"
        :class="[
          'w-full flex items-center justify-between px-4 py-3 rounded-lg transition hover:cursor-pointer',
          isActive('/') ? 'bg-gray-100' : 'hover:bg-gray-100',
        ]"
      >
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            ></path>
          </svg>
          <span class="text-gray-800 font-medium">Fil d'actualité</span>
        </div>
        <span class="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
          {{ postStore.postsCount }}
        </span>
      </button>

      <button
        @click="navigateTo('/friends')"
        :class="[
          'w-full flex items-center justify-between px-4 py-3 rounded-lg transition hover:cursor-pointer',
          isActive('/friends') ? 'bg-gray-100' : 'hover:bg-gray-100',
        ]"
      >
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            ></path>
          </svg>
          <span class="text-gray-600 font-medium">Amis</span>
        </div>
        <div class="flex items-center gap-2">
          <span
            v-if="userStore.pendingRequestsCount > 0"
            class="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
          >
            {{ userStore.pendingRequestsCount }}
          </span>
          <span class="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
            {{ userStore.friendsCount }}
          </span>
        </div>
      </button>

      <button
        @click="navigateTo('/profile')"
        :class="[
          'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition hover:cursor-pointer',
          isActive('/profile') ? 'bg-gray-100' : 'hover:bg-gray-100',
        ]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5 text-gray-600"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
        </svg>

        <span class="text-gray-600 font-medium">Profil</span>
      </button>
    </nav>

    <!-- Profil utilisateur en bas -->
    <div class="p-4 border-t border-gray-200">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center"
        >
          <div v-if="userStore.currentUserAvatar">
            <img
              :src="userStore.currentUserAvatar"
              alt="Avatar"
              class="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <div v-else>
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              ></path>
            </svg>
          </div>
        </div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-gray-800">
            {{ userStore.currentUserName }}
          </p>
          <p class="text-xs text-gray-500">
            {{ userStore.currentUser?.work || "Membre" }}
          </p>
        </div>
        <button
          @click="logout"
          class="hover:text-red-500 transition hover:cursor-pointer"
          title="Déconnexion"
        >
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { useUserStore } from "@/stores/UserStore";
import { usePostStore } from "@/stores/PostsStore";
import { useRouter, useRoute } from "vue-router";
import { defineEmits, onMounted } from "vue";

const emit = defineEmits(["logout"]);

const userStore = useUserStore();
const postStore = usePostStore();
const router = useRouter();
const route = useRoute();

function navigateTo(path) {
  router.push(path);
}

function isActive(path) {
  return route.path === path;
}

function logout() {
  userStore.logout();
  emit("logout");
}

onMounted(async () => {
  if (userStore.isAuthenticated) {
    await userStore.fetchCurrentUser();
  }
});
</script>
