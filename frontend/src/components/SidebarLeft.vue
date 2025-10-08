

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
          isActive('/')
            ? 'bg-gray-100'
            : 'hover:bg-gray-100'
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
          isActive('/friends')
            ? 'bg-gray-100'
            : 'hover:bg-gray-100'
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
        @click="navigateTo('/settings')"
        :class="[
          'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition hover:cursor-pointer',
          isActive('/settings')
            ? 'bg-gray-100'
            : 'hover:bg-gray-100'
        ]"
      >
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          ></path>
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          ></path>
        </svg>
        <span class="text-gray-600 font-medium">Paramètres</span>
      </button>
    </nav>

    <!-- Profil utilisateur en bas -->
    <div class="p-4 border-t border-gray-200">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
          </svg>
        </div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-gray-800">
            {{ userStore.currentUserName }}
          </p>
          <p class="text-xs text-gray-500">
            {{ userStore.currentUser?.work || 'Membre' }}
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
import { useUserStore } from '@/stores/UserStore';
import { usePostStore } from '@/stores/PostsStore';
import { useRouter, useRoute } from 'vue-router';
import { defineEmits } from "vue";

const emit = defineEmits(["logout"])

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
  userStore.logout()
  emit("logout")
}
</script>
