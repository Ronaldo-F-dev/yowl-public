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

    <section class="relative w-full max-w-7xl p-4">
      <div
        class="backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 flex flex-col md:flex-row overflow-hidden motion-safe:animate-[fadeInUp_1s_ease-out]">

        <div class="hidden md:block md:w-1/2 lg:w-[45%]">
          <img src="/femmes.jpg" alt="deux femmes joyeuses en orange"
            class="h-full w-full object-cover rounded-l-3xl saturate-150 hover:scale-105 transition-transform duration-700 ease-in-out">
        </div>

        <div class="flex-1 p-14 flex flex-col justify-center bg-orange-100 blur-1xl">
          <h2 class="text-5xl font-bold tracking-tight text-orange-900 sm:text-6xl mb-10 text-left">YOWL</h2>

          <div class="text-center mb-10">
            <h4 class="text-3xl font-semibold text-orange-900">S'inscrire</h4>
            <p class="mt-4 text-lg font-semibold text-orange-900">Accède à des milliers de commentaires sur differents sujets</p>
          </div>

          <form @submit.prevent="Inscription" class="space-y-7">

           <!-- <div>
              <label for="photo">Photo</label>
              <input type="file" id="photo" name="photo" accept="image/*">
            </div> -->

            <div>
              <label for="nom" class="block text-md font-bold text-orange-900">Nom</label>
              <input v-model="nom" type="text" id="nom" placeholder="Votre nom"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.nom" class="text-pink-400 text-sm mt-1">{{ errors.nom }}</p>
            </div>

            <div>
              <label for="prenom" class="block text-md font-bold text-orange-900">Prenom</label>
              <input v-model="prenom" type="text" id="prenom" placeholder="Votre prenom"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.prenom" class="text-pink-400 text-sm mt-1">{{ errors.prenom }}</p>
            </div>

            <div>
              <label for="work" class="block text-md font-bold text-orange-900">Profession</label>
              <input v-model="work" type="text" id="work" placeholder="Votre profession"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.work" class="text-pink-400 text-sm mt-1">{{ errors.work }}</p>
            </div>

            <div>
              <label for="dateOfBirth" class="block text-md font-bold text-orange-900">Date de naissance</label>
              <input v-model="dateOfBirth" type="date" id="dateOfBirth"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.dateOfBirth" class="text-pink-400 text-sm mt-1">{{ errors.dateOfBirth }}</p>
            </div>

            <div>
              <label for="telephone" class="block text-md font-bold text-orange-900">Numero de telephone</label>
              <input v-model="telephone" type="string" id="telephone" placeholder="+229 01-02-03-04-05"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.telephone" class="text-pink-400 text-sm mt-1">{{ errors.telephone }}</p>
            </div>

            <div>
              <label for="email" class="block text-md font-bold text-orange-900">Email</label>
              <input v-model="email" type="email" id="email" placeholder="unexemple@email.com"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.email" class="text-pink-400 text-sm mt-1">{{ errors.email }}</p>
            </div>

            <div>
              <label for="password" class="block text-md font-bold text-orange-900">Mot de passe</label>
              <input v-model="password" type="password" id="password" placeholder="********"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.password" class="text-pink-400 text-sm mt-1">{{ errors.password }}</p>
            </div>

            <div>
              <label for="password_confirmation" class="block text-md font-bold text-orange-900">Confirmation du mot de passe</label>
              <input v-model="password_confirmation" type="password" id="password_confirmation" placeholder="********"
                class="mt-2 block w-full rounded-xl bg-white/60 px-4 py-3.5 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                required />
              <p v-if="errors.password_confirmation" class="text-pink-400 text-sm mt-1">{{ errors.password_confirmation }}</p>
            </div>

            <button type="submit"
              class="w-full rounded-xl bg-gradient-to-r from-yellow-300 via-red-500 to-yellow-300 px-5 py-3.5 text-white font-semibold shadow-lg hover:opacity-90 focus:ring-2 focus:ring-indigo-300 transform hover:scale-[1.03] transition duration-300">
              Créer un compte
            </button>

            <p class="text-sm text-gray-700 text-center">
              Vous avez déjà un compte?
              <router-link to="/signIn" class="text-green-600 font-medium hover:underline">Se connecter ici</router-link>
            </p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const nom = ref("");
const prenom = ref("");
const work = ref("");
const telephone = ref ("");
const email = ref("");
const password = ref("");
const password_confirmation = ref("");
const dateOfBirth = ref("");
const errors = ref({});

function sanitizeInput(input) {
  // Empêche XSS ou code injection simple
  return input.replace(/[<>"'`;(){}]/g, "");
}

function validateNom(nom) {
  const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  return regex.test(nom);
}

function validatePrenom(prenom) {
  const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  return regex.test(prenom);
}

function validateWork(work) {
  const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  return regex.test(work);
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

async function Inscription() {
  errors.value = {};

  const cleanNom = sanitizeInput(nom.value);
  const cleanPrenom = sanitizeInput(prenom.value);
  //const cleanTelephone = sanitizeInput(telephone.value);
  const cleanWork = sanitizeInput(work.value);
  const cleanEmail = sanitizeInput(email.value);
  const cleanPassword = sanitizeInput(password.value);
  const cleanPassword_confirmation = sanitizeInput(password_confirmation.value);

  if (!validateEmail(cleanEmail)) {
    errors.value.email = "Email invalide.";
  }

  if (cleanPassword.length < 8) {
    errors.value.password = "Le mot de passe doit contenir au moins 8 caractères.";
  }

  if (cleanPassword_confirmation !== cleanPassword) {
    errors.value.password = "Les mots de passe ne sont pas conformes";
  }

  const birth = new Date(dateOfBirth.value);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today < new Date(birth.setFullYear(today.getFullYear()))) {
    age--;
  }

  if (age < 13 || age > 35) {
    errors.value.dateOfBirth = "Vous ne remplissez pas les conditions pour accéder à ce site.";
  }

  else if ((Object.keys(errors.value).length === 0) && (validateEmail(cleanEmail)) && (validateNom(cleanNom)) && (validatePrenom(cleanPrenom)) && (validateWork(cleanWork))) {

    const newUser = {
      email: cleanEmail,
      password: cleanPassword,
      password_confirmation: cleanPassword_confirmation,
      name:cleanNom + " "+ cleanPrenom,
      work: cleanWork,
      dateOfBirth : dateOfBirth.value,
    }

    const api = axios.create({
      baseURL: 'https://api-yowl.coding-academy.website/api/v1',
      headers: {
        //'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })
    const req = await api.post('/register', newUser);

    console.log(req.data);


    alert("Inscription reussie !");
  }
}
</script>
