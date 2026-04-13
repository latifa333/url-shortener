<template>
  <div v-if="!allLinks || allLinks.length === 0" class="text-center py-20 bg-blue-50/30 rounded-[3rem] border-2 border-dashed border-blue-100">
    <div class="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-sm mb-4 text-blue-300">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
    </div>
    <p class="text-blue-900/40 text-lg font-medium">No links yet. Shorten your first URL above.</p>
  </div>
  
  <div v-else class="space-y-4">
    <div class="flex items-center justify-between px-4 mb-6">
      <div class="flex items-center gap-3">
        <div class="w-2 h-8 bg-blue-600 rounded-full"></div>
        <h3 class="text-blue-950 font-black text-xl uppercase tracking-tight">Your Shortened Links</h3>
      </div>
      
      <button 
        @click="openConfirmClearAll"
        class="flex items-center gap-2 px-4 py-2 text-red-500/60 hover:text-red-600 hover:bg-red-50 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
        Clear All
      </button>
    </div>
    
    <div class="grid gap-4">
      <ShortenedCard 
        v-for="link in allLinks" 
        :key="link.id" 
        :link="link" 
      />
    </div>
  </div>

  <ConfirmDelete 
    v-model="showConfirmModal" 
    :link="{ originalUrl: `all ${allLinks.length} links` }"
    @confirm="handleClearAll"
  />
</template>

<script setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
import ShortenedCard from './ShortenedCard.vue';
import ConfirmDelete from './ConfirmDelete.vue';

const store = useStore();
const allLinks = computed(() => store.state.links || []);
const showConfirmModal = ref(false);

const openConfirmClearAll = () => {
  if (allLinks.value.length > 0) {
    showConfirmModal.value = true;
  }
};

const handleClearAll = () => {
  const links = store.state.links || [];
  links.forEach(link => {
    store.dispatch('deleteLink', link.id);
  });
};
</script>