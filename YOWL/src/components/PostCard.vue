<template>
  <article class="bg-white rounded-2xl shadow-sm p-6">

    <div class="flex items-start justify-between mb-4">
      <div class="flex items-center gap-3">

        <img
          :src="post.author.photo"
          alt="Avatar"
          class="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 class="font-semibold text-gray-900">{{ post.author.name }}</h3>
          <p class="text-sm text-gray-500">{{ formattedDate }}</p>
        </div>
      </div>
      <button class="text-gray-400 hover:text-gray-600 hover:cursor-pointer">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path>
        </svg>
      </button>
    </div>

    <p class="text-gray-700 mb-4 leading-relaxed">
      {{ post.content.description }}
    </p>

    <p v-if="post.link" class="text-blue-500 mb-4 leading-relaxed font-semibold hover:underline hover:cursor-pointer">
      <span class="text-black">URL : </span>
      <a :href="post.link" target="_blank" rel="noopener noreferrer">{{ post.link }}</a>
    </p>

    <div v-if="post.content.image" class="rounded-xl overflow-hidden mb-4">
      <img :src="post.content.image" alt="Post image" class="w-full h-80 object-cover" />
    </div>

    <div class="flex items-center justify-between pt-4 border-t border-gray-100">
      <button class="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition hover:cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
        </svg>
        <span class="text-sm font-medium">{{ post.likes }} J'aimes</span>
      </button>

      <button class="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition hover:cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
        <span class="text-sm font-medium">{{ post.comments.length }} Commentaires</span>
      </button>

      <button class="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
        </svg>
        <span class="text-sm font-medium">{{ post.shares }} Partages</span>
      </button>

      <button class="text-gray-400 hover:text-purple-600 transition">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
        </svg>
      </button>
    </div>

    <form @submit.prevent="handleCommentPost">
      <div class="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
        <img
          :src="UserStore.currentUserAvatar"
          alt="Avatar"
          class="w-10 h-10 rounded-full object-cover"
        />
        <input
          type="text"
          v-model="comment"
          placeholder="Ajouter un commentaire..."
          class="flex-1 px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        />

        <label class="text-gray-400 hover:text-purple-600 hover:cursor-pointer">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
          </svg>
          <input type="file" class="hidden" @change="handleFileUpload" />
        </label>

        <button type="button" class="text-gray-400 hover:text-purple-600 hover:cursor-pointer">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </button>

        <button type="submit" class="text-purple-600 hover:text-purple-700 hover:cursor-pointer">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
          </svg>
        </button>
      </div>
    </form>
  </article>
</template>

<script setup>
import { ref, computed } from "vue";
import { usePostStore } from "@/stores/PostsStore";
import { useUserStore } from "@/stores/UserStore";

const PostStore = usePostStore();
const UserStore = useUserStore();

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
});

const comment = ref("");

const formattedDate = computed(() => {
  if (!props.post.createdAt) return "";
    const rawDate = props.post.createdAt;
    const date = new Date(rawDate);

    const options = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Africa/Porto-Novo"
    };
    let str = new Intl.DateTimeFormat("fr-FR", options).format(date);
    return str
  }
)

function handleCommentPost() {
  if (comment.value.trim()) {
    const newComment = {
      id: Date.now().toString(),
      author: UserStore.currentUser,
      content: comment.value,
      createdAt: new Date()
    };

    PostStore.addComment(props.post._id, newComment);
    comment.value = "";
  }
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    console.log('Fichier sélectionné:', file.name);
  }
}
</script>
