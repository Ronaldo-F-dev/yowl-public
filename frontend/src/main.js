import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./assets/main.css";
import { useUserStore } from "./stores/UserStore";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

const token = localStorage.getItem("authToken");
if (token) {
  const userStore = useUserStore();
  userStore.fetchCurrentUser();
  userStore.initializeSentRequests();
}

app.mount("#app");
