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
                {{ userStore.friendsCount }} ami{{ userStore.friendsCount > 1 ? "s" : "" }}
              </span>
            </div>

            <div class="relative mb-6">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Rechercher un ami..."
                class="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white text-sm"
              />
              <svg
                class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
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
            </div>

            <div class="flex gap-4 border-b border-gray-200">
              <button
                @click="activeTab = 'allUsers'"
                :class="[
                  'px-4 py-2 font-medium transition border-b-2 hover:cursor-pointer',
                  activeTab === 'allUsers'
                    ? 'text-purple-600 border-purple-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700',
                ]"
              >
                Tous les Utilisateurs
              </button>
              <button
                @click="activeTab = 'all'"
                :class="[
                  'px-4 py-2 font-medium transition border-b-2 hover:cursor-pointer',
                  activeTab === 'all'
                    ? 'text-purple-600 border-purple-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700',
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
                    : 'text-gray-500 border-transparent hover:text-gray-700',
                ]"
              >
                Demandes
                <span
                  v-if="userStore.pendingRequestsCount > 0"
                  class="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
                >
                  {{ userStore.pendingRequestsCount }}
                </span>
              </button>
            </div>
          </div>

          <div class="space-y-4">
            <template v-if="activeTab === 'allUsers'">
              <div v-if="userStore.isLoading" class="flex justify-center py-12">
                <svg
                  class="animate-spin h-8 w-8 text-purple-600"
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
              </div>
              <div
                v-else-if="userStore.searchUsers(searchQuery).length === 0"
                class="text-center py-12 text-gray-500 bg-white rounded-2xl"
              >
                <p class="text-lg">Aucun Utilisateur trouvé</p>
                <p class="text-sm mt-2">
                  Invitez des amis à s'inscrire pour agrandir votre réseau !
                </p>
              </div>

              <UserCard
                v-else
                v-for="user in userStore.searchUsers(searchQuery)"
                :key="user._id"
                :user="user"
                type="user"
              />
            </template>
            <template v-if="activeTab === 'all'">
              <div v-if="userStore.isLoading" class="flex justify-center py-12">
                <svg
                  class="animate-spin h-8 w-8 text-purple-600"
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
              </div>
              <div
                v-else-if="userStore.searchFriends(searchQuery).length === 0"
                class="text-center py-12 text-gray-500 bg-white rounded-2xl"
              >
                <p class="text-lg">Aucun ami trouvé</p>
                <p class="text-sm mt-2">
                  Commencez à ajouter des amis pour agrandir votre réseau !
                </p>
              </div>

              <FriendCard
                v-else
                v-for="friend in userStore.searchFriends(searchQuery)"
                :key="friend._id"
                :friend="friend"
                type="friend"
              />
            </template>

            <template v-if="activeTab === 'requests'">
              <div v-if="userStore.isLoading" class="flex justify-center py-12">
                <svg
                  class="animate-spin h-8 w-8 text-purple-600"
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
              </div>
              <div
                v-else-if="userStore.friendRequests.length === 0"
                class="text-center py-12 text-gray-500 bg-white rounded-2xl"
              >
                <p class="text-lg">Aucune demande en attente</p>
              </div>

              <FriendCard
                v-else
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

    <!-- Modal Profil -->
    <div
      v-if="selectedProfile"
      class="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50"
      @click.self="selectedProfile = null"
    >
      <div
        class="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
      >
        <div class="relative">
          <div class="h-20 bg-gradient-to-r from-purple-500 to-cyan-500"></div>
          <button
            @click="selectedProfile = null"
            class="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100"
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

        <div class="pt-15 px-6 pb-6">
          <div class="flex items-end gap-4 -mt-12 mb-4">
            <img
              :src="selectedProfile.photo"
              class="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
            />
            <div class="flex-1 pb-2">
              <h2 class="text-2xl font-bold text-gray-900">{{ selectedProfile.name }}</h2>
              <p class="text-gray-600">{{ selectedProfile.work }}</p>
            </div>
          </div>

          <div class="flex justify-center mb-6 p-4 bg-gray-50 rounded-lg">
            <div class="text-center">
              <div v-if="isLoadingProfile" class="flex justify-center">
                <svg
                  class="animate-spin h-6 w-6 text-purple-600"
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
              </div>
              <div v-else>
                <p class="text-2xl font-bold text-purple-600">
                  {{ selectedProfile.stats?.posts || 0 }}
                </p>
                <p class="text-sm text-gray-500">Posts</p>
              </div>
            </div>
          </div>

          <div v-if="selectedProfile.bio" class="mb-6">
            <h3 class="font-semibold text-gray-900 mb-2">À propos</h3>
            <p class="text-gray-600">{{ selectedProfile.bio }}</p>
          </div>

          <div v-if="selectedProfile.email && settingsStore.privacy.showEmail" class="mb-4">
            <p class="text-sm text-gray-500">
              <span class="font-medium">Email:</span> {{ selectedProfile.email }}
            </p>
          </div>

          <div v-if="selectedProfile.phone && settingsStore.privacy.showPhone" class="mb-6">
            <p class="text-sm text-gray-500">
              <span class="font-medium">Téléphone:</span> {{ selectedProfile.phone }}
            </p>
          </div>

          <div class="flex gap-3">
            <button
              v-if="!userStore.isFriend(selectedProfile._id)"
              @click="sendFriendRequest(selectedProfile._id)"
              :disabled="isLoadingFriendAction"
              class="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <svg
                v-if="isLoadingFriendAction"
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
              {{ isLoadingFriendAction ? "Envoi..." : "Ajouter comme ami" }}
            </button>
            <button
              v-else
              @click="removeFriend(selectedProfile._id)"
              :disabled="isLoadingFriendAction"
              class="flex-1 px-6 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <svg
                v-if="isLoadingFriendAction"
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-600"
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
              {{ isLoadingFriendAction ? "Suppression..." : "Retirer des amis" }}
            </button>
            <button
              class="px-6 py-3 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition font-medium"
            >
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import FriendCard from "@/components/FriendCard.vue";
import { useUserStore } from "@/stores/UserStore";
import { useSettingsStore } from "@/stores/SettingsStore";
import { getUserById } from "@/services/api";
import UserCard from "@/components/UserCard.vue";

const userStore = useUserStore();
const settingsStore = useSettingsStore();
const searchQuery = ref("");
const activeTab = ref("all");
const selectedProfile = ref(null);
const isLoadingProfile = ref(false);
const isLoadingFriendAction = ref(false);

async function sendFriendRequest(userId) {
  isLoadingFriendAction.value = true;
  try {
    await userStore.sendFriendRequest(userId);
    selectedProfile.value = null;
    alert("Demande d'ami envoyée !");
  } catch (error) {
    if (error.status === 422) {
      alert("Vous avez déjà envoyé une demande d'ami à cet utilisateur.");
    } else {
      alert("Erreur lors de l'invitation.");
    }
  } finally {
    isLoadingFriendAction.value = false;
  }
}

async function removeFriend(friendId) {
  if (confirm("Êtes-vous sûr de vouloir retirer cet ami ?")) {
    isLoadingFriendAction.value = true;
    try {
      await userStore.removeFriend(friendId);
      selectedProfile.value = null;
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      alert("Erreur lors de la suppression de l'ami");
    } finally {
      isLoadingFriendAction.value = false;
    }
  }
}

async function viewFriendProfile(friend) {
  isLoadingProfile.value = true;
  try {
    const userResponse = await getUserById(friend._id);

    const postsCount =
      userResponse.success && userResponse.data.posts ? userResponse.data.posts.length : 0;

    selectedProfile.value = {
      ...friend,
      stats: {
        posts: postsCount,
      },
      bio: friend.bio || userResponse.data?.bio || "Aucune biographie disponible",
    };
  } catch (error) {
    console.error("Erreur lors du chargement du profil:", error);
    selectedProfile.value = {
      ...friend,
      stats: {
        posts: 0,
      },
      bio: friend.bio || "Aucune biographie disponible",
    };
  } finally {
    isLoadingProfile.value = false;
  }
}

if (typeof window !== "undefined") {
  window.viewFriendProfile = viewFriendProfile;
}

onMounted(async () => {
  await userStore.fetchUsers();
  await userStore.loadFriends();
  await userStore.loadFriendRequests();
});
</script>
