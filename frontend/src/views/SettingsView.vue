<template>
  <div class="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 h-screen">
    <Header />
    <div class="flex h-[calc(100vh-77px)]">
      <SideBarLeft @logout="handlelogout" />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-4xl mx-auto py-6 px-4">
          <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div class="p-6 border-b border-gray-200">
              <h1 class="text-2xl font-bold text-gray-900">Paramètres</h1>
              <p class="text-sm text-gray-500 mt-1">Gérez vos préférences et votre compte</p>
            </div>

            <div class="flex">
              <nav class="w-64 border-r border-gray-200 p-4">
                <button
                  @click="activeTab = 'profile'"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg font-medium transition mb-2 hover:cursor-pointer',
                    activeTab === 'profile'
                      ? 'bg-purple-100 text-purple-600'
                      : 'text-gray-600 hover:bg-gray-100',
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      ></path>
                    </svg>
                    <span>Mon profil</span>
                  </div>
                </button>

                <button
                  @click="activeTab = 'notifications'"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg font-medium transition mb-2 hover:cursor-pointer',
                    activeTab === 'notifications'
                      ? 'bg-purple-100 text-purple-600'
                      : 'text-gray-600 hover:bg-gray-100',
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      ></path>
                    </svg>
                    <span>Notifications</span>
                  </div>
                </button>

                <button
                  @click="activeTab = 'privacy'"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg font-medium transition mb-2 hover:cursor-pointer',
                    activeTab === 'privacy'
                      ? 'bg-purple-100 text-purple-600'
                      : 'text-gray-600 hover:bg-gray-100',
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      ></path>
                    </svg>
                    <span>Confidentialité</span>
                  </div>
                </button>

                <button
                  @click="activeTab = 'display'"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg font-medium transition hover:cursor-pointer',
                    activeTab === 'display'
                      ? 'bg-purple-100 text-purple-600'
                      : 'text-gray-600 hover:bg-gray-100',
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      ></path>
                    </svg>
                    <span>Affichage</span>
                  </div>
                </button>
              </nav>

              <div class="flex-1 p-6">
                <div v-if="activeTab === 'profile'" class="space-y-6">
                  <div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-4">
                      Informations personnelles
                    </h2>

                    <div class="mb-6">
                      <label class="block text-sm font-medium text-gray-700 mb-2"
                        >Photo de profil</label
                      >
                      <div class="flex items-center gap-4">
                        <img
                          :src="avatarPreview || userStore.currentUserAvatar"
                          alt="Avatar"
                          class="w-20 h-20 rounded-full object-cover"
                        />
                        <label
                          class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition font-medium text-sm hover:cursor-pointer"
                        >
                          Changer la photo
                          <input
                            type="file"
                            accept="image/*"
                            @change="handleAvatarUpload"
                            class="hidden"
                          />
                        </label>
                        <button
                          v-if="avatarPreview"
                          @click="removeAvatar"
                          class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-medium text-sm"
                        >
                          Annuler
                        </button>
                      </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                        <input
                          v-model="editedProfile.firstName"
                          type="text"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                        <input
                          v-model="editedProfile.lastName"
                          type="text"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          v-model="editedProfile.email"
                          type="email"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2"
                          >Téléphone</label
                        >
                        <input
                          v-model="editedProfile.phone"
                          type="tel"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2"
                          >Profession</label
                        >
                        <input
                          v-model="editedProfile.work"
                          type="text"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2"
                          >Biographie</label
                        >
                        <textarea
                          v-model="editedProfile.bio"
                          rows="4"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                          placeholder="Parlez-nous de vous..."
                        ></textarea>
                      </div>
                    </div>

                    <div class="flex gap-3 mt-6">
                      <button
                        @click="saveProfile"
                        class="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition font-medium hover:cursor-pointer"
                      >
                        Enregistrer les modifications
                      </button>
                      <button
                        @click="cancelProfileEdit"
                        class="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium hover:cursor-pointer"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>

                <div v-if="activeTab === 'notifications'" class="space-y-6">
                  <div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-4">
                      Préférences de notifications
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">
                      Choisissez comment vous souhaitez être notifié
                    </p>

                    <div class="space-y-4">
                      <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p class="font-medium text-gray-900">Notifications par email</p>
                          <p class="text-sm text-gray-500">
                            Recevez des emails pour les activités importantes
                          </p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            v-model="settingsStore.notifications.email"
                            @change="saveNotificationSettings"
                            class="sr-only peer"
                          />
                          <div
                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
                          ></div>
                        </label>
                      </div>

                      <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p class="font-medium text-gray-900">Notifications push</p>
                          <p class="text-sm text-gray-500">
                            Recevez des notifications sur votre appareil
                          </p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            v-model="settingsStore.notifications.push"
                            @change="saveNotificationSettings"
                            class="sr-only peer"
                          />
                          <div
                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
                          ></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-if="activeTab === 'privacy'" class="space-y-6">
                  <div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-4">
                      Confidentialité et sécurité
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">
                      Contrôlez qui peut voir vos informations
                    </p>

                    <div class="space-y-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Visibilité du profil
                        </label>
                        <select
                          v-model="settingsStore.privacy.profileVisibility"
                          @change="savePrivacySettings"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 hover:cursor-pointer"
                        >
                          <option value="public">Public - Tout le monde peut voir</option>
                          <option value="friends">Amis uniquement</option>
                          <option value="private">Privé - Personne ne peut voir</option>
                        </select>
                      </div>

                      <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p class="font-medium text-gray-900">Afficher mon adresse email</p>
                          <p class="text-sm text-gray-500">
                            Les autres peuvent voir votre adresse email
                          </p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            v-model="settingsStore.privacy.showEmail"
                            @change="savePrivacySettings"
                            class="sr-only peer"
                          />
                          <div
                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
                          ></div>
                        </label>
                      </div>

                      <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p class="font-medium text-gray-900">Afficher mon numéro de téléphone</p>
                          <p class="text-sm text-gray-500">
                            Les autres peuvent voir votre numéro de téléphone
                          </p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            v-model="settingsStore.privacy.showPhone"
                            @change="savePrivacySettings"
                            class="sr-only peer"
                          />
                          <div
                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
                          ></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-if="activeTab === 'display'" class="space-y-6">
                  <div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-4">
                      Préférences d'affichage
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">
                      Personnalisez l'apparence de l'application
                    </p>

                    <div class="space-y-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2"> Thème </label>
                        <div class="grid grid-cols-2 gap-4">
                          <button
                            @click="changeTheme('light')"
                            :class="[
                              'p-4 rounded-lg border-2 transition',
                              settingsStore.display.theme === 'light'
                                ? 'border-purple-600 bg-purple-50'
                                : 'border-gray-200 hover:border-gray-300',
                            ]"
                          >
                            <div class="flex items-center gap-3">
                              <svg
                                class="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  stroke-width="2"
                                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                ></path>
                              </svg>
                              <span class="font-medium">Clair</span>
                            </div>
                          </button>

                          <button
                            @click="changeTheme('dark')"
                            :class="[
                              'p-4 rounded-lg border-2 transition',
                              settingsStore.display.theme === 'dark'
                                ? 'border-purple-600 bg-purple-50'
                                : 'border-gray-200 hover:border-gray-300',
                            ]"
                          >
                            <div class="flex items-center gap-3">
                              <svg
                                class="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  stroke-width="2"
                                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                ></path>
                              </svg>
                              <span class="font-medium">Sombre</span>
                            </div>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2"> Langue </label>
                        <select
                          v-model="settingsStore.display.language"
                          @change="saveDisplaySettings"
                          class="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 hover:cursor-pointer"
                        >
                          <option value="fr">Français</option>
                          <option value="en">English</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="mt-8 pt-6 border-t border-gray-200">
                  <button
                    @click="resetSettings"
                    class="px-6 py-2.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-medium hover:cursor-pointer"
                  >
                    Réinitialiser tous les paramètres
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SidebarRight />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, watch } from "vue";
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import { useSettingsStore } from "@/stores/SettingsStore";
import { useUserStore } from "@/stores/UserStore";
import { uploadImage } from "@/services/imageUpload";

const isSaving = ref(false);

const settingsStore = useSettingsStore();
const userStore = useUserStore();

const activeTab = ref("profile");
const avatarPreview = ref(null);
const avatarFile = ref(null);

const editedProfile = reactive({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  bio: "",
  work: "",
});

function initializeProfile() {
  if (userStore.currentUser) {
    editedProfile.firstName = userStore.currentUser.firstName || "";
    editedProfile.lastName = userStore.currentUser.lastName || "";
    editedProfile.email = userStore.currentUser.email || "";
    editedProfile.phone = userStore.currentUser.phone || "";
    editedProfile.bio = userStore.currentUser.bio || "";
    editedProfile.work = userStore.currentUser.work || "";
  }
}

function handlelogout() {
  Object.assign(editedProfile, {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    bio: "",
    work: "",
  });
}

watch(
  () => userStore.currentUser,
  (newUser) => {
    if (newUser) {
      initializeProfile();
    }
  },
  { immediate: true }
);

onMounted(async () => {
  await userStore.fetchCurrentUser();
  await settingsStore.loadSettings();
});

function handleAvatarUpload(event) {
  const file = event.target.files[0];
  if (file) {
    avatarFile.value = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      avatarPreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

function removeAvatar() {
  avatarPreview.value = null;
  avatarFile.value = null;
}

async function saveProfile() {
  isSaving.value = true;

  try {
    const updates = { ...editedProfile };

    if (avatarFile.value) {
      updates.photo = await uploadImage(avatarFile.value);
    }

    await userStore.updateUser(updates);

    avatarPreview.value = null;
    avatarFile.value = null;
    alert("Profil mis à jour avec succès !");
  } catch (error) {
    console.error("Erreur mise à jour:", error);
    alert("Erreur lors de la mise à jour du profil");
  } finally {
    isSaving.value = false;
  }
}

function cancelProfileEdit() {
  initializeProfile();
  removeAvatar();
}

function saveNotificationSettings() {
  console.log("Paramètres de notifications sauvegardés:", settingsStore.notifications);
}

function savePrivacySettings() {
  console.log("Paramètres de confidentialité sauvegardés:", settingsStore.privacy);
}

function changeTheme(theme) {
  settingsStore.display.theme = theme;
  saveDisplaySettings();
}

function saveDisplaySettings() {
  console.log("Paramètres d'affichage sauvegardés:", settingsStore.display);
}

function resetSettings() {
  if (confirm("Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?")) {
    settingsStore.resetToDefaults();
    cancelProfileEdit();
    alert("Paramètres réinitialisés aux valeurs par défaut");
  }
}
</script>
