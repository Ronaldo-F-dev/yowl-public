<template>
  <header
    class="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10"
  >
    <div class="flex max-w-xl gap-20 mx-auto">
      <div class="relative">
        <input
          v-model="searchQuery"
          @input="handleSearch"
          type="text"
          placeholder="Rechercher des sujets, personnes ..."
          class="w-xl pl-4 pr-10 py-2.5 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white text-sm"
        />
        <svg
          class="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 hover:cursor-pointer"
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

        <!-- Résultats de recherche -->
        <div
          v-if="searchQuery && searchResults.length > 0"
          class="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto"
        >
          <div class="p-2">
            <p class="text-xs text-gray-500 px-3 py-2">Résultats</p>
            <button
              v-for="result in searchResults"
              :key="result.id"
              @click="selectSearchResult(result)"
              class="w-full text-left px-3 py-2 rounded hover:bg-gray-50 flex items-center gap-3"
            >
              <img
                v-if="result.type === 'user'"
                :src="result.photo"
                class="w-8 h-8 rounded-full"
              />
              <div class="flex-1">
                <p class="font-medium text-sm">{{ result.name }}</p>
                <p class="text-xs text-gray-500">{{ result.subtitle }}</p>
              </div>
            </button>
          </div>
        </div>
        <div
          v-else-if="searchQuery && searchResults.length === 0"
          class="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 p-4"
        >
          <p class="text-sm text-gray-500 text-center">Aucun résultat trouvé</p>
        </div>
      </div>

      <button
        @click="showPostModal = true"
        class="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-6 py-2.5 rounded-full font-medium flex items-center gap-2 hover:shadow-lg transition hover:cursor-pointer"
      >
        <span>Poster</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
      </button>
    </div>

    <div class="flex items-center gap-4 ml-8 justify-end">
      <div class="flex gap-4">
        <div class="mr-16 relative">
          <button @click="showProfileMenu = !showProfileMenu">
            <img
              :src="userStore.currentUserAvatar"
              alt="Avatar"
              class="w-10 h-10 rounded-full object-cover hover:ring-2 hover:ring-purple-500 transition"
            />
          </button>

          <!-- Menu profil -->
          <div
            v-if="showProfileMenu"
            class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2"
          >
            <router-link
              to="/settings"
              @click="showProfileMenu = false"
              class="block px-4 py-2 hover:bg-gray-50 text-sm"
            >
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  ></path>
                </svg>
                Mon profil
              </div>
            </router-link>
            <button
              @click="handleLogout"
              class="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-red-600"
            >
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  ></path>
                </svg>
                Se déconnecter
              </div>
            </button>
          </div>
        </div>

        <!-- <button
          @click="showMessagesModal = true"
          class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition hover:cursor-pointer"
        >
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            ></path>
          </svg>
        </button>

        <button
          @click="showNotifications = !showNotifications"
          class="relative w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition hover:cursor-pointer"
        >
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            ></path>
          </svg>
          <span
            v-if="unreadNotifications > 0"
            class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
          >
            {{ unreadNotifications }}
          </span>


          <div
            v-if="showNotifications"
            class="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto"
          >
            <div class="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 class="font-semibold">Notifications</h3>
              <button
                v-if="unreadNotifications > 0"
                @click="markAllAsRead"
                class="text-xs text-purple-600 hover:underline"
              >
                Tout marquer comme lu
              </button>
            </div>
            <div v-if="notifications.length === 0" class="p-8 text-center text-gray-500">
              <p class="text-sm">Aucune notification</p>
            </div>
            <button
              v-for="notif in notifications"
              :key="notif.id"
              @click="handleNotificationClick(notif)"
              :class="[
                'w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition',
                !notif.read ? 'bg-purple-50' : ''
              ]"
            >
              <div class="flex gap-3">
                <img :src="notif.avatar" class="w-10 h-10 rounded-full" />
                <div class="flex-1">
                  <p class="text-sm">{{ notif.message }}</p>
                  <p class="text-xs text-gray-500 mt-1">{{ notif.time }}</p>
                </div>
              </div>
            </button>
          </div>
        </button> -->

        <router-link to="/settings" class="group">
          <button
            class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition hover:cursor-pointer"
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
          </button>
        </router-link>
      </div>
    </div>

    <!-- Modale pour créer un post -->
    <div
      v-if="showPostModal"
      class="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50"
      @click.self="showPostModal = false"
    >
      <div class="bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-xl font-bold">Créer un post</h2>
          <button @click="showPostModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <div class="p-6">
          <div class="flex items-center gap-3 mb-4">
            <img :src="userStore.currentUserAvatar" class="w-12 h-12 rounded-full" />
            <div>
              <p class="font-semibold">{{ userStore.currentUserName }}</p>
              <p class="text-sm text-gray-500">{{ userStore.currentUser?.work }}</p>
            </div>
          </div>

          <textarea
            v-model="newPost.description"
            placeholder="Quoi de neuf ?"
            rows="5"
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          ></textarea>

          <input
            v-model="newPost.link"
            type="url"
            placeholder="Ajouter un lien"
            class="w-full px-4 py-3 mt-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <div v-if="newPost.imagePreview" class="mt-4 relative">
            <img :src="newPost.imagePreview" class="w-full rounded-lg" />
            <button
              @click="removeImage"
              class="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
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

          <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <label class="flex items-center gap-2 text-gray-600 hover:text-purple-600 cursor-pointer">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
              <span class="text-sm font-medium">Ajouter une image</span>
              <input type="file" accept="image/*" @change="handleImageUpload" class="hidden" />
            </label>

            <button
              @click="createPost"
              :disabled="!newPost.description.trim()"
              :class="[
                'px-6 py-2.5 rounded-lg font-medium transition',
                newPost.description.trim()
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              ]"
            >
              Publier
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modale Messages -->
    <div
      v-if="showMessagesModal"
      class="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50"
      @click.self="showMessagesModal = false"
    >
      <div class="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold">Messages</h2>
          <button @click="showMessagesModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
        <p class="text-center text-gray-500 py-8">Fonctionnalité à venir</p>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useUserStore } from '@/stores/UserStore';
import { usePostStore } from '@/stores/PostsStore';
import { useRouter } from 'vue-router';
import { uploadImage } from '@/services/imageUpload';

const isUploading = ref(false);



const userStore = useUserStore();
const postStore = usePostStore();
const router = useRouter();

const searchQuery = ref('');
const searchResults = ref([]);

const showPostModal = ref(false);
const showMessagesModal = ref(false);
const showNotifications = ref(false);
const showProfileMenu = ref(false);

const newPost = ref({
  description: '',
  link: '',
  image: null,
  imagePreview: null
});

// const notifications = ref([
//   {
//     id: '1',
//     message: 'Marie Dupont a aimé votre post',
//     avatar: 'https://i.pravatar.cc/150?img=5',
//     time: 'Il y a 5 min',
//     read: false
//   },
//   {
//     id: '2',
//     message: 'Jean Martin a commenté votre post',
//     avatar: 'https://i.pravatar.cc/150?img=12',
//     time: 'Il y a 1 heure',
//     read: false
//   },
//   {
//     id: '3',
//     message: 'Sophie Bernard vous a envoyé une demande d\'ami',
//     avatar: 'https://i.pravatar.cc/150?img=9',
//     time: 'Il y a 2 heures',
//     read: true
//   }
// ]);

// const unreadNotifications = computed(() =>
//   notifications.value.filter(n => !n.read).length
// );

function handleSearch() {
  if (!searchQuery.value.trim()) {
    searchResults.value = [];
    postStore.clearSearchQuery();
    return;
  }

  const query = searchQuery.value.toLowerCase();

  const friendResults = userStore.friends
    .filter(f => f.name.toLowerCase().includes(query))
    .map(f => ({
      id: f._id,
      type: 'user',
      name: f.name,
      subtitle: f.work,
      photo: f.photo
    }));

  const postResults = postStore.posts
    .filter(p =>
      p.content.description.toLowerCase().includes(query) ||
      (p.link && p.link.toLowerCase().includes(query)) ||
      p.author.name.toLowerCase().includes(query)
    )
    .map(p => ({
      id: p._id,
      type: 'post',
      name: p.content.description.substring(0, 50) + '...',
      subtitle: `Par ${p.author.name}`,
      photo: p.author.photo
    }));

  searchResults.value = [...friendResults, ...postResults].slice(0, 8);
}

function selectSearchResult(result) {
  if (result.type === 'user') {
    router.push('/friends');
  } else if (result.type === 'post') {
    postStore.setSearchQuery(searchQuery.value);
    if (router.currentRoute.value.path !== '/') {
      router.push('/');
    }
  }
  searchQuery.value = '';
  searchResults.value = [];
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    newPost.value.image = file; // Stocker le File, pas le base64

    // Preview locale
    const reader = new FileReader();
    reader.onload = (e) => {
      newPost.value.imagePreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

function removeImage() {
  newPost.value.image = null;
  newPost.value.imagePreview = null;
}

async function createPost() {
  if (!newPost.value.description.trim()) return;

  isUploading.value = true;
  let imageUrl = null;

  try {
    // Upload l'image si présente
    if (newPost.value.image) {
      imageUrl = await uploadImage(newPost.value.image);
    }

    const post = {
      author: {
        name: userStore.currentUserName,
        work: userStore.currentUser?.work || 'Membre',
        photo: userStore.currentUserAvatar,
        userId: userStore.currentUser?.id
      },
      content: {
        description: newPost.value.description,
        image: imageUrl // URL au lieu de base64
      },
      link: newPost.value.link || null
    };

    await postStore.addPost(post);

    // Reset
    newPost.value = {
      description: '',
      link: '',
      image: null,
      imagePreview: null
    };
    showPostModal.value = false;
  } catch (error) {
    console.error('Erreur création post:', error);
    alert('Erreur lors de la création du post');
  } finally {
    isUploading.value = false;
  }
}

// function markAllAsRead() {
//   notifications.value.forEach(n => n.read = true);
// }

// function handleNotificationClick(notif) {
//   notif.read = true;
//   showNotifications.value = false;
// }

function handleLogout() {
  showProfileMenu.value = false;
  userStore.logout();
  router.push('/');
}

onMounted(() => {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.relative')) {
      showNotifications.value = false;
      showProfileMenu.value = false;
    }
  });
});
</script>
