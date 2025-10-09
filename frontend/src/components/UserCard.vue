<template>
  <article class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">
    <div class="flex items-start justify-between">
      <div class="flex items-center gap-4 flex-1">
        <div class="relative">
          <img :src="user.photo || 'https://cdn.dribbble.com/userupload/17081295/file/original-457ba68e823a6be7626e6a795e47437b.jpg?resize=752x752&vertical=center'" alt="Avatar" class="w-16 h-16 rounded-full object-cover" />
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
            class="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition font-medium text-sm hover:cursor-pointer"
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
            class="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition font-medium text-sm hover:cursor-pointer"
          >
            Accepter
          </button>
          <button
            @click="rejectRequest"
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium text-sm hover:cursor-pointer"
          >
            Refuser
          </button>
        </template>
        <template v-if="type === 'user'">
          <button
            @click="sendRequest"
            class="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition font-medium text-sm hover:cursor-pointer"
            >
            Inviter
          </button>
          <button
            @click="viewProfile"
            class="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition font-medium text-sm hover:cursor-pointer"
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
    type: String,
    default: null,
  },
});

function viewProfile() {
  if (window.viewFriendProfile) {
    window.viewFriendProfile(props.user);
  }
}

function removeFriend() {
  if (confirm(`Êtes-vous sûr de vouloir retirer ${props.friend.name} de vos amis ?`)) {
    userStore.removeFriend(props.friend._id);
  }
}

function acceptRequest() {
  userStore.acceptFriendRequest(props.requestId);
}

function rejectRequest() {
  userStore.rejectFriendRequest(props.requestId);
}
async function sendRequest() {
    await userStore.sendFriendRequest(props.user._id);

}
</script>
