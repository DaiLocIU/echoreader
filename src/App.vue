<script setup lang="ts">
import { Book, AudioLines, Notebook, User } from "lucide-vue-next";
</script>

<template>
  <div
    class="flex flex-col h-screen w-screen bg-app text-text-main font-sans overflow-hidden"
  >
    <!-- Main Content Area -->
    <main class="flex-1 overflow-y-auto overflow-x-hidden bg-app pb-[80px]">
      <router-view></router-view>
    </main>

    <!-- Bottom Navigation -->
    <nav
      class="fixed bottom-0 w-full h-[64px] bg-card border-t border-white/5 flex items-center justify-around z-50"
    >
      <router-link
        to="/"
        class="flex flex-col items-center justify-center w-full h-full text-text-muted hover:text-white transition-colors gap-1 group"
        active-class="text-gold"
      >
        <Book :size="24" class="group-[.router-link-active]:stroke-gold" />
        <span class="text-[10px] font-medium">Library</span>
      </router-link>

      <router-link
        to="/reader"
        class="flex flex-col items-center justify-center w-full h-full text-text-muted hover:text-white transition-colors gap-1 group"
        active-class="text-gold"
      >
        <AudioLines
          :size="24"
          class="group-[.router-link-active]:stroke-gold"
        />
        <span class="text-[10px] font-medium">Reader</span>
      </router-link>

      <router-link
        to="/vocab"
        class="flex flex-col items-center justify-center w-full h-full text-text-muted hover:text-white transition-colors gap-1 group"
        active-class="text-gold"
      >
        <Notebook :size="24" class="group-[.router-link-active]:stroke-gold" />
        <span class="text-[10px] font-medium">Vocab</span>
      </router-link>

      <router-link
        to="/profile"
        class="flex flex-col items-center justify-center w-full h-full text-text-muted hover:text-white transition-colors gap-1 group"
        active-class="text-gold"
      >
        <User :size="24" class="group-[.router-link-active]:stroke-gold" />
        <span class="text-[10px] font-medium">Profile</span>
      </router-link>
    </nav>
  </div>
</template>

<style>
/* Global resets handled by Tailwind */
</style>
