import { createRouter, createWebHistory } from "vue-router";
import LibraryView from "../views/LibraryView.vue";
import ReaderView from "../views/ReaderView.vue";
import VocabView from "../views/VocabView.vue";
import ProfileView from "../views/ProfileView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: LibraryView },
    { path: "/reader", component: ReaderView },
    { path: "/vocab", component: VocabView },
    { path: "/profile", component: ProfileView },
  ],
});

export default router;
