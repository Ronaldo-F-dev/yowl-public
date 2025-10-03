<template>
  <div class="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 h-screen">
    <Header />
    <div class="flex h-[calc(100vh-77px)]">
      <SideBarLeft />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-4xl mx-auto py-6 px-4">
          <div class="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div class="flex items-center justify-between mb-6">
              <h1 class="text-2xl font-bold text-gray-900">Mes Amis</h1>
              <span class="text-sm text-gray-500">
                {{ userStore.friendsCount }} ami{{ userStore.friendsCount > 1 ? 's' : '' }}
              </span>
            </div>

            <div class="relative mb-6">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Rechercher un ami..."
                class="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white text-sm"
              />
              <svg class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>

            <div class="flex gap-4 border-b border-gray-200">
              <button
                @click="activeTab = 'all'"
                :class="[
                  'px-4 py-2 font-medium transition border-b-2 hover:cursor-pointer',
                  activeTab === 'all'
                    ? 'text-purple-600 border-purple-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                ]"
              >
                Tous les amis
              </button>
              <button
                @click="activeTab = 'requests'"
                :class="[
                  'px-4 py-2 font-medium transition border-b-2 flex items-center gap-2 hover:cursor-pointer',
                  activeTab === 'requests'
                    ? 'text-purple-600 border-purple-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                ]"
              >
                Demandes
                <span v-if="userStore.pendingRequestsCount > 0"
                      class="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {{ userStore.pendingRequestsCount }}
                </span>
              </button>
            </div>
          </div>

          <div class="space-y-4">
            <template v-if="activeTab === 'all'">
              <div v-if="userStore.searchFriends(searchQuery).length === 0"
                   class="text-center py-12 text-gray-500 bg-white rounded-2xl">
                <p class="text-lg">Aucun ami trouvé</p>
                <p class="text-sm mt-2">Commencez à ajouter des amis pour agrandir votre réseau !</p>
              </div>

              <FriendCard
                v-for="friend in userStore.searchFriends(searchQuery)"
                :key="friend._id"
                :friend="friend"
                type="friend"
              />
            </template>

            <template v-if="activeTab === 'requests'">
              <div v-if="userStore.friendRequests.length === 0"
                   class="text-center py-12 text-gray-500 bg-white rounded-2xl">
                <p class="text-lg">Aucune demande en attente</p>
              </div>

              <FriendCard
                v-for="request in userStore.friendRequests"
                :key="request._id"
                :friend="request.user"
                :request-id="request._id"
                type="request"
              />
            </template>
          </div>
        </div>
      </main>
      <SidebarRight />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import FriendCard from "@/components/FriendCard.vue";
import { useUserStore } from "@/stores/UserStore";

const userStore = useUserStore();
const searchQuery = ref('');
const activeTab = ref('all');

onMounted(() => {
  userStore.friends = [
    {
      _id: '1',
      name: 'Marie Dupont',
      work: 'Designer UI/UX',
      photo: 'https://i.pravatar.cc/150?img=5',
    },
    {
      _id: '2',
      name: 'Jean Martin',
      work: 'Développeur Full Stack',
      photo: 'https://i.pravatar.cc/150?img=12',
    },
    {
      _id: '3',
      name: 'Sophie Bernard',
      work: 'Chef de projet',
      photo: 'https://i.pravatar.cc/150?img=9',
    }
  ];

  userStore.friendRequests = [
    {
      _id: 'req1',
      user: {
        _id: '4',
        name: 'Pierre Dubois',
        work: 'Data Scientist',
        photo: 'https://i.pravatar.cc/150?img=15',
      },
      sentAt: new Date()
    }
  ];
});
</script>
