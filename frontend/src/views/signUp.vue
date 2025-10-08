<template>
  <div class="relative min-h-screen flex items-center justify-center bg-green-200 overflow-hidden">
    <div
      class="absolute -top-40 -left-40 w-96 h-96 bg-white/40 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite]"
    ></div>
    <div
      class="absolute top-20 right-20 w-72 h-72 bg-white/40 rounded-full blur-3xl animate-[spin_20s_linear_infinite]"
    ></div>
    <div
      class="absolute bottom-10 left-2/3 w-100 h-100 bg-white/40 rounded-full blur-3xl animate-[bounce_10s_infinite]"
    ></div>

    <section class="relative w-full max-w-7xl p-4">
      <div
        class="backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 flex flex-col md:flex-row overflow-hidden motion-safe:animate-[fadeInUp_1s_ease-out]"
      >
        <div class="hidden md:block md:w-1/2 lg:w-[45%]">
          <img
            src="/femmes.jpg"
            alt="deux femmes joyeuses en orange"
            class="h-full w-full object-cover rounded-l-3xl saturate-150 hover:scale-105 transition-transform duration-700 ease-in-out"
          />
        </div>

        <div class="flex-1 p-14 flex flex-col justify-center bg-orange-100 blur-1xl">
          <h2 class="text-5xl font-bold tracking-tight text-orange-900 sm:text-6xl mb-10 text-left">
            YOWL
          </h2>

          <div class="text-center mb-10">
            <h4 class="text-3xl font-semibold text-orange-900">S'inscrire</h4>
            <p class="mt-4 text-lg font-semibold text-orange-900">
              Accède à des milliers de commentaires sur différents sujets
            </p>
          </div>

          <form @submit.prevent="Inscription" class="space-y-7">
            <div>
              <label for="nom" class="block text-md font-bold text-orange-900">Nom</label>
              <input
                v-model="nom"
                type="text"
                id="nom"
                placeholder="Votre nom"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
            </div>

            <div>
              <label for="prénom" class="block text-md font-bold text-orange-900">Prénom</label>
              <input
                v-model="prénom"
                type="text"
                id="prénom"
                placeholder="Votre prénom"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
            </div>

            <div>
              <label for="dateNaissance" class="block text-md font-bold text-orange-900"
                >Date de naissance</label
              >
              <input
                v-model="dateNaissance"
                type="date"
                id="dateNaissance"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
              <p v-if="errors.dateNaissance" class="text-pink-400 text-sm mt-1">
                {{ errors.dateNaissance }}
              </p>
            </div>

            <div>
              <label for="phone" class="block text-md font-bold text-orange-900"
                >Numéro de téléphone</label
              >
              <input
                v-model="phone"
                type="string"
                id="phone"
                placeholder="+229 01-02-03-04-05"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
              <p v-if="errors.phone" class="text-pink-400 text-sm mt-1">{{ errors.phone }}</p>
            </div>

            <div>
              <label for="email" class="block text-md font-bold text-orange-900">Email</label>
              <input
                v-model="email"
                type="email"
                id="email"
                placeholder="unexemple@email.com"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
              <p v-if="errors.email" class="text-pink-400 text-sm mt-1">{{ errors.email }}</p>
            </div>

            <div>
              <label for="password" class="block text-md font-bold text-orange-900"
                >Mot de passe</label
              >
              <input
                v-model="password"
                type="password"
                id="password"
                placeholder="********"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
              <p v-if="errors.password" class="text-pink-400 text-sm mt-1">{{ errors.password }}</p>
            </div>

            <div>
              <label for="passwordConfirm" class="block text-md font-bold text-orange-900"
                >Confirmation du mot de passe</label
              >
              <input
                v-model="passwordConfirm"
                type="password"
                id="passwordConfirm"
                placeholder="********"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required
              />
              <p v-if="errors.passwordConfirm" class="text-pink-400 text-sm mt-1">
                {{ errors.passwordConfirm }}
              </p>
            </div>

            <div
              v-if="errors.general"
              class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
            >
              {{ errors.general }}
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full rounded-xl bg-gradient-to-r from-yellow-300 via-red-500 to-yellow-300 px-5 py-3.5 text-white font-semibold shadow-lg hover:opacity-90 focus:ring-2 focus:ring-indigo-300 transform hover:scale-[1.03] transition duration-300 disabled:opacity-50 flex items-center justify-center"
            >
              <svg
                v-if="loading"
                class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
              {{ loading ? "Création..." : "Créer un compte" }}
            </button>

            <p class="text-sm text-gray-700 text-center">
              Vous avez déjà un compte?
              <router-link to="/signIn" class="text-green-600 font-medium hover:underline"
                >Se connecter ici</router-link
              >
            </p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";

const nom = ref("");
const prénom = ref("");
const email = ref("");
const password = ref("");
const passwordConfirm = ref("");
const dateNaissance = ref("");

const errors = ref({});
const loading = ref(false);

function validateNom(nom) {
  const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  return regex.test(nom);
}

function validatePrénom(prénom) {
  const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  return regex.test(prénom);
}

function sanitizeInput(input) {
  // Empêche XSS ou code injection simple
  return input.replace(/[<>"'`;(){}]/g, "");
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

async function Inscription() {
  errors.value = {};
  loading.value = true;

  try {
    const cleanNom = sanitizeInput(nom.value);
    const cleanEmail = sanitizeInput(email.value);
    const cleanPassword = sanitizeInput(password.value);

    if (!validateEmail(cleanEmail)) {
      errors.value.email = "Email invalide.";
    }

    if (cleanPassword.length < 8) {
      errors.value.password = "Le mot de passe doit contenir au moins 8 caractères.";
    }

    const birth = new Date(dateNaissance.value);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today < new Date(birth.setFullYear(today.getFullYear()))) {
      age--;
    }

    if (age < 13 || age > 35 || age == 0) {
      errors.value.dateNaissance = "Vous ne remplissez pas les conditions pour accéder à ce site.";
    } else if (
      Object.keys(errors.value).length === 0 &&
      validateEmail(cleanEmail) &&
      validateNom(cleanNom) &&
      validatePrénom(validatePrénom)
    ) {
      alert("Inscription réussie !");
    }
  } catch (error) {
    console.error("Erreur lors de l'inscription:", error);
    errors.value.general = "Une erreur est survenue lors de l'inscription";
  } finally {
    loading.value = false;
  }
}
</script>
