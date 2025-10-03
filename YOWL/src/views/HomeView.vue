<script setup lang="ts">
import SideBarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import Header from "@/components/HeaderHome.vue";
import { usePostStore } from "@/stores/PostsStore";

const store = usePostStore()

</script>

<template>
  <div class="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 h-screen">
    <Header />
    <div class="flex h-[calc(100vh-77px)]">
      <SideBarLeft />

      <main class="flex-1 overflow-y-auto">
        <!-- Posts -->
        <PostCard
          v-for=""
          :key="post._id"
          :post="post"
        />
      </main>

      <SidebarRight />
    </div>
  </div>
</template>
