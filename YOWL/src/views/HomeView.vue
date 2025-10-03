<template>
  <div class="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 h-screen">
    <Header />
    <div class="flex h-[calc(100vh-77px)]">
      <SideBarLeft />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-2xl mx-auto py-6 px-4 space-y-4">

          <div v-if="postStore.posts.length === 0"
               class="text-center py-12 text-gray-500">
            <p class="text-lg">Aucun post pour le moment</p>
            <p class="text-sm mt-2">Soyez le premier à partager quelque chose !</p>
          </div>

          <PostCard
            v-for="post in postStore.sortedPosts"
            :key="post._id"
            :post="post"
          />
        </div>
      </main>

      <SidebarRight />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import PostCard from "@/components/PostCard.vue";
import { usePostStore } from "@/stores/PostsStore";
import { useUserStore } from "@/stores/UserStore";

const postStore = usePostStore();
const userStore = useUserStore();

onMounted(() => {
  postStore.posts = [
    {
      _id: '1',
      author: {
        name: 'Lucie Vert',
        work: 'PDG, MTN Bénin',
        photo: 'https://i.pravatar.cc/150?img=1'
      },
      content: {
        description: "Le Lorem Ipsum est un faux texte employé dans la composition et la mise en page avant impression. Il est le faux texte standard de l'industrie depuis le XVIe siècle. #incroyable #génial #uiux #apprentissagemachine",
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=400&fit=crop'
      },
      link: 'https://example.com',
      likes: 12,
      comments: [],
      shares: 187,
      createdAt: new Date()
    },
    {
      _id: '2',
      author: {
        name: 'Yael Odilon',
        work: 'Amatrice de jeux vidéos',
        photo: 'https://i.pravatar.cc/150?img=2'
      },
      content: {
        description: "Le Lorem Ipsum est un faux texte employé dans la composition et la mise en page avant impression. #incroyable #génial",
        image: null
      },
      link: null,
      likes: 8,
      comments: [],
      shares: 45,
      createdAt: new Date()
    },
    {
      _id: '3',
      author: {
        name: 'Jotaro Kujo',
        work: 'Streamer',
        photo: 'https://i.pravatar.cc/150?img=3'
      },
      content: {
        description: "Le Lorem Ipsum est un faux texte employé dans la composition et la mise en page avant impression. Il est le faux texte standard de l'industrie depuis le XVIe siècle. #incroyable #génial #uiux #apprentissagemachine",
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop'
      },
      link: null,
      likes: 15,
      comments: [],
      shares: 98,
      createdAt: new Date()
    }
  ];

  userStore.setCurrentUser({
    firstName: 'Azunyan',
    lastName: 'U. Wu',
    role: 'Membre',
    photo: 'https://i.pravatar.cc/150?img=10',
    email: 'azunyan.wu@example.com',
    phone: '+229 12 34 56 78',
    bio: 'Passionné de technologie et de design',
    work: 'Designer UI/UX'
  });
});
</script>
