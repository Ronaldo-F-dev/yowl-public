<template>
  <article class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
    <div class="flex items-start justify-between">
      <div class="flex items-center gap-4 flex-1">
        <div class="relative">
          <img :src="friend.photo" alt="Avatar" class="w-16 h-16 rounded-full object-cover" />
        </div>

        <div class="flex-1">
          <h3 class="font-semibold text-gray-900 text-lg">{{ friend.name }}</h3>
          <p class="text-sm text-gray-500 mb-1">{{ friend.work }}</p>
        </div>
      </div>

      <div class="flex gap-2">
        <template v-if="type === 'friend'">
          <button
            @click="viewProfile"
            class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition font-medium text-sm hover:cursor-pointer"
          >
            Voir le profil
          </button>
          <button
            @click="removeFriend"
            :disabled="isLoading"
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <svg
              v-if="isLoading"
              class="animate-spin -ml-1 mr-1 h-4 w-4 text-gray-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Retirer
          </button>
        </template>

        <template v-if="type === 'request'">
          <button
            @click="acceptRequest"
            :disabled="isLoading"
            class="px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <svg
              v-if="isLoading"
              class="animate-spin -ml-1 mr-1 h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Accepter
          </button>
          <button
            @click="rejectRequest"
            :disabled="isLoading"
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <svg
              v-if="isLoading"
              class="animate-spin -ml-1 mr-1 h-4 w-4 text-gray-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Refuser
          </button>
        </template>
      </div>
    </div>
  </article>
</template>

<script setup>
import { ref } from "vue";
import { useUserStore } from "@/stores/UserStore";

const userStore = useUserStore();
const isLoading = ref(false);

const props = defineProps({
  friend: {
    type: Object,
    required: true,
  },
  type: {
    type: String,
    required: true,
    validator: (value) => ["friend", "request"].includes(value),
  },
  requestId: {
    type: String,
    default: null,
  },
});

function viewProfile() {
  if (window.viewFriendProfile) {
    window.viewFriendProfile(props.friend);
  }
}

async function removeFriend() {
  if (confirm(`Êtes-vous sûr de vouloir retirer ${props.friend.name} de vos amis ?`)) {
    isLoading.value = true;
    try {
      await userStore.removeFriend(props.friend._id);
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    } finally {
      isLoading.value = false;
    }
  }
}

async function acceptRequest() {
  isLoading.value = true;
  try {
    await userStore.acceptFriendRequest(props.requestId);
  } catch (error) {
    console.error("Erreur lors de l'acceptation:", error);
  } finally {
    isLoading.value = false;
  }
}

async function rejectRequest() {
  isLoading.value = true;
  try {
    await userStore.rejectFriendRequest(props.requestId);
  } catch (error) {
    console.error("Erreur lors du rejet:", error);
  } finally {
    isLoading.value = false;
  }
}
</script>
