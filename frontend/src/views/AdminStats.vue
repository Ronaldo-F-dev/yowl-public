<template>
    <div class="bg-gray-50 min-h-screen">
      <div class="flex h-screen">
        <div
          class="hidden lg:block w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-20"
        >
          <SideBarLeft />
        </div>
  
        <div class="fixed top-0 left-64 right-0 z-40 hidden lg:block">
          <Header />
        </div>
  
        <div class="lg:hidden fixed top-0 left-0 right-0 z-40">
          <Header />
        </div>
  
        <div class="flex-1 flex flex-col bg-gray-50 lg:ml-64 lg:pt-16 pt-16">
          <div class="flex-1 flex bg-gray-50">
            <main class="flex-1 overflow-y-auto max-w-6xl mx-auto">
              <div class="max-w-7xl mx-auto py-8 px-4">
                <div class="mb-8">
                  <h1 class="text-2xl font-bold text-gray-900 px-2">Statistiques</h1>
                  <div class="grid grid-cols-4 gap-2">  
                    <StatCard />
                </div>
            </div>
              </div>
            </main>
          </div>
        </div>
      </div>
      </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from "vue";
  import SideBarLeft from "@/components/SidebarLeft.vue";
  import Header from "@/components/HeaderHome.vue";
  import api from "@/services/api";
  import StatCard from "@/components/StatCard.vue";

  const searchQuery = ref("");
  const roleFilter = ref("");
  const showCreateModal = ref(false);
  const showEditModal = ref(false);
  const loading = ref(false);
  const users = ref([]);
  const formData = ref({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "user",
    work: "",
  });
  const editingUser = ref(null);
  
  // Computed
  const filteredUsers = computed(() => {
    let filtered = users.value;
  
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      filtered = filtered.filter(
        (user) => user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
      );
    }
  
    if (roleFilter.value) {
      filtered = filtered.filter((user) => user.role === roleFilter.value);
    }
  
    return filtered;
  });
  
  // Méthodes
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("fr-FR");
  };
  
  const fetchUsers = async () => {
    loading.value = true;
    try {
      const response = await api.get("/admin/users");
      users.value = response.data;
    } catch (error) {
      console.error("Erreur lors du chargement des utilisateurs:", error);
      if (error.response?.status === 401) {
        alert("Vous devez être administrateur pour accéder à cette page.");
      }
    } finally {
      loading.value = false;
    }
  };
  
  const editUser = (user) => {
    editingUser.value = user;
    formData.value = {
      name: user.name,
      email: user.email,
      password: "",
      role: user.role || "user",
      work: user.work || "",
    };
    showEditModal.value = true;
  };
  
  const deleteUser = async (user) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${user.name}" ?`)) {
      try {
        await api.delete(`/users/${user.id}`);
        await fetchUsers();
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Erreur lors de la suppression de l'utilisateur");
      }
    }
  };
  
  const submitForm = async () => {
    loading.value = true;
    try {
      let dataToSend = { ...formData.value };
      
      // Pour la modification, ne pas envoyer le mot de passe s'il est vide
      if (showEditModal.value && !dataToSend.password) {
        delete dataToSend.password;
        delete dataToSend.password_confirmation;
      }
      
      if (showCreateModal.value && !dataToSend.password_confirmation) {
        dataToSend.password_confirmation = dataToSend.password;
      }
      
      console.log("Données envoyées:", dataToSend);
      if (showCreateModal.value) {
        await api.post("/users", dataToSend);
      } else {
        await api.put(`/users/${editingUser.value.id}`, dataToSend);
      }
      closeModal();
      await fetchUsers();
    } catch (error) {
      console.error("Erreur lors de la soumission:", error);
      console.error("Détails de l'erreur:", error.response?.data);
      
      if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        let errorMessage = "Erreurs de validation:\n";
        for (const field in errors) {
          errorMessage += `- ${field}: ${errors[field].join(", ")}\n`;
        }
        alert(errorMessage);
      } else {
        alert("Erreur lors de la sauvegarde");
      }
    } finally {
      loading.value = false;
    }
  };
  
  const closeModal = () => {
    showCreateModal.value = false;
    showEditModal.value = false;
    editingUser.value = null;
    formData.value = {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      role: "user",
      work: "",
    };
  };
  
  onMounted(async () => {
    await fetchUsers();
  });
  </script>
  