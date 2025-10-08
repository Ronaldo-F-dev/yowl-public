<template>
  <article class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
    <div class="flex items-start justify-between">
      <div class="flex items-center gap-4 flex-1">
        <div class="relative">
          <img :src="user.photo" alt="Avatar" class="w-16 h-16 rounded-full object-cover" />
        </div>

        <div class="flex-1">
          <h3 class="font-semibold text-gray-900 text-lg">{{ user.name }}</h3>
          <p class="text-sm text-gray-500 mb-1">{{ user.work }}</p>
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
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium text-sm hover:cursor-pointer"
          >
            Retirer
          </button>
        </template>

        <template v-if="type === 'request'">
          <button
            @click="acceptRequest"
            :disabled="userStore.isLoading"
            class="px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 flex items-center"
          >
            <svg
              v-if="userStore.isLoading"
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
            {{ userStore.isLoading ? "Accepte..." : "Accepter" }}
          </button>
          <button
            @click="rejectRequest"
            :disabled="userStore.isLoading"
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 flex items-center"
          >
            <svg
              v-if="userStore.isLoading"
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
            {{ userStore.isLoading ? "Refus..." : "Refuser" }}
          </button>
        </template>
        <template v-if="type === 'user'">
          <button
            @click="sendRequest"
            :disabled="userStore.isLoading || userStore.hasSentRequest(user._id)"
            :class="[
              'px-4 py-2 rounded-lg transition font-medium text-sm hover:cursor-pointer disabled:opacity-50 flex items-center',
              userStore.hasSentRequest(user._id)
                ? 'bg-gray-100 text-gray-600'
                : 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:shadow-lg',
            ]"
          >
            <svg
              v-if="userStore.isLoading"
              class="animate-spin -ml-1 mr-1 h-4 w-4"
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
                :class="userStore.hasSentRequest(user._id) ? 'fill-gray-600' : 'fill-white'"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {{
              userStore.isLoading
                ? "Envoi..."
                : userStore.hasSentRequest(user._id)
                ? "Demande envoyée"
                : "Inviter"
            }}
          </button>
          <button
            @click="viewProfile"
            class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition font-medium text-sm hover:cursor-pointer"
          >
            Voir le profil
          </button>
        </template>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useUserStore } from "@/stores/UserStore";

const userStore = useUserStore();

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  type: {
    type: String,
    required: true,
    validator: (value) => ["friend", "request", "user"].includes(value),
  },
  requestId: {
    type: [String, Number],
    default: null,
  },
});

function viewProfile() {
  if (window.viewFriendProfile) {
    window.viewFriendProfile(props.user);
  }
}

function removeFriend() {
  if (confirm(`Êtes-vous sûr de vouloir retirer ${props.user.name} de vos amis ?`)) {
    userStore.removeFriend(props.user._id);
  }
}

function acceptRequest() {
  userStore.acceptFriendRequest(props.requestId);
}

function rejectRequest() {
  userStore.rejectFriendRequest(props.requestId);
}
async function sendRequest() {
  if (userStore.hasSentRequest(props.user._id)) {
    return;
  }

  try {
    await userStore.sendFriendRequest(props.user._id);
  } catch (error) {
    if (error.status === 422) {
      alert("Vous avez déjà envoyé une demande d'ami à cet utilisateur.");
    } else {
      alert("Erreur lors de l'invitation.");
    }
  }
}
</script>
