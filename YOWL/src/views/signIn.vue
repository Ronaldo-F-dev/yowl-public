<template>
  <div class="relative min-h-screen flex items-center justify-center bg-green-200 overflow-hidden">

    <div
      class="absolute -top-40 -left-40 w-96 h-96 bg-white/40 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite]">
    </div>
    <div
      class="absolute top-20 right-20 w-72 h-72 bg-white/40 rounded-full blur-3xl animate-[spin_20s_linear_infinite]">
    </div>
    <div
      class="absolute bottom-10 left-2/3 w-100 h-100 bg-white/40 rounded-full blur-3xl animate-[bounce_10s_infinite]">
    </div>

    <section class="relative w-full max-w-6xl p-1">
      <div
        class="backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 flex flex-col md:flex-row overflow-hidden motion-safe:animate-[fadeInUp_1s_ease-out]">

        <div class="hidden md:block md:w-1/2">
          <img src="/jeune.jpg" alt="jeune homme en tenue orange"
            class="h-full w-full object-cover rounded-l-3xl saturate-150 hover:scale-105 transition-transform duration-700 ease-in-out">
        </div>

        <section class="flex-1 p-10 flex flex-col justify-center bg-orange-100 blur-1xl">
          <h2 class="text-4xl font-bold tracking-tight text-orange-900 sm:text-5xl mb-15">YOWL</h2>

          <div class="text-center mb-10">
            <h4 class="text-3xl sm:text-3xl font-semibold text-orange-900">Se connecter</h4>
            <p class="mt-10 text-lg font-semibold text-orange-900">Rejoins la communauté pour partager ton vibe</p>
          </div>

          <form @submit.prevent="SeConnecter" method="POST" class="space-y-6">
            <div>
              <label for="email" class="block text-md font-bold text-orange-900">Email</label>
              <input v-model="email" type="email" name="email" id="email" autocomplete="email" placeholder="Votre email"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
            </div>

            <div>
              <label for="password" class="block text-md font-bold text-orange-900">Mot de passe</label>
              <input v-model="password" type="password" name="password" id="password" autocomplete="current-password"
                placeholder="********"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3 text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
            </div>

            <div class="flex items-center gap-3">
              <input id="remember" name="remember" type="checkbox"
                class="h-4 w-4 rounded border-gray-600 bg-gray-800 text-pink-400 focus:ring-pink-50" />
              <label for="remember" class="text-sm text-orange-900">Se souvenir de moi</label>
            </div>

            <div class="text-right">
              <router-link to="/resetPassword" class="text-sm text-orange-900 font-medium hover:underline transition"> Mot de passe oublié ? </router-link>
            </div>

            <button type="submit"
              class="w-full rounded-xl bg-gradient-to-r from-yellow-300 via-red-500 to-yellow-300 px-4 py-3 text-white font-semibold shadow-lg hover:opacity-90 focus:ring-2 focus:ring-indigo-300 transform hover:scale-[1.03] transition duration-300">
              Se connecter
            </button>

            <p class="text-sm text-gray-700 text-center">
              Vous n'avez pas un compte?
              <router-link to="/signUp" class="text-brand-brown1 font-medium hover:underline text-green-600">Créer un compte ici</router-link>

            </p>
          </form>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import router from "@/router";

const email = ref("");
const password = ref("");
const remember = ref(false); 
const errors = ref({});
const loading = ref(false);

function sanitizeInput(input) {
  return input.replace(/[<>"'`;(){}]/g, "");
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

async function SeConnecter() {
  errors.value = {};
  loading.value = true;

  const cleanEmail = sanitizeInput(email.value.trim());
  const cleanPassword = sanitizeInput(password.value.trim());

  if (!validateEmail(cleanEmail)) {
    errors.value.email = "Email invalide.";
  }
  if (cleanPassword.length < 8) {
    errors.value.password = "Le mot de passe doit contenir au moins 8 caractères.";
  }

  if (Object.keys(errors.value).length > 0) {
    loading.value = false;
    return;
  }

  try {
    const response = await axios.post("https://api-yowl.coding-academy.website/api/v1/login", {
      email: cleanEmail,
      password: cleanPassword,
    });

    if (response.data?.token) {
      if (remember.value) {
        localStorage.setItem("userToken", response.data.token);
        localStorage.setItem("rememberEmail", cleanEmail);
        localStorage.setItem("rememberChecked", true);
      } 
      else {
        sessionStorage.setItem("userToken", response.data.token);
        localStorage.removeItem("rememberEmail");
        localStorage.removeItem("rememberChecked");
      }

      router.push("/HomeView");
    } 
    else if (response.data?.error === "invalid_credentials") {
      errors.value.general = "Email ou mot de passe incorrect.";
    } 
    else {
      throw new Error("Réponse du serveur invalide.");
    }
  } 
  catch (error) {
    console.error("Erreur de connexion :", error);

    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        errors.value.general = "Email ou mot de passe incorrect.";
      } else if (status === 404) {
        errors.value.general = "Compte introuvable. Veuillez vous inscrire.";
      } else {
        errors.value.general = error.response.data?.message || "Erreur serveur.";
      }
    } else {
      errors.value.general = "Impossible de se connecter au serveur.";
    }
  } 
  finally {
    loading.value = false;
  }
}

onMounted(() => {
  const savedEmail = localStorage.getItem("rememberEmail");
  const wasChecked = localStorage.getItem("rememberChecked");

  if (savedEmail && wasChecked) {
    email.value = savedEmail;
    remember.value = true;
  }
});
</script>