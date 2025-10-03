<script setup>
import { useUserStore } from '@/stores/UserStore';
import { usePostStore } from '@/stores/PostsStore';

const userStore = useUserStore();
const postStore = usePostStore();
</script>

<template>
  <aside class="w-auto max-w-70 bg-white border-r border-gray-200 p-4 flex flex-col">
    <nav class="space-y-2 flex-2">
      <a href="#" class="flex items-center justify-between px-4 py-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
          </svg>
          <span class="text-gray-800 font-medium">Fil d'actualité</span>
        </div>
        <span class="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
          {{ postStore.postsCount }}
        </span>
      </a>
    </nav>

    <div class="flex items-center gap-3 p-3 border-t border-gray-200 mt-auto">
      <img
        :src="userStore.currentUserAvatar"
        alt="Avatar"
        class="w-10 h-10 rounded-full object-cover"
      />
      <div class="flex-1">
        <p class="text-sm font-semibold text-gray-800">
          {{ userStore.currentUserName }}
        </p>
        <p class="text-xs text-gray-500">
          {{ userStore.selectedUser?.role || 'Membre' }}
        </p>
      </div>
      <button @click="userStore.logout()" class="hover:text-red-500 transition">
        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
        </svg>
      </button>
    </div>
  </aside>
</template>
