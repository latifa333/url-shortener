<template>
  <div class="bg-white rounded-3xl border border-blue-50 p-6 shadow-[0_10px_30px_-15px_rgba(30,58,138,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(30,58,138,0.15)] transition-all group">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1">
          <div class="w-1.5 h-1.5 rounded-full bg-blue-200"></div>
          <p class="text-blue-900/40 text-xs font-bold uppercase tracking-widest">Original URL</p>
        </div>
        <p class="text-blue-950 font-medium truncate pr-4">{{ link.originalUrl }}</p>
      </div>
      
      <div class="flex-1 min-w-0 px-0 md:px-6 border-zinc-100 md:border-x">
        <div class="flex items-center gap-2 mb-1">
          <div class="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
          <p class="text-blue-900/40 text-xs font-bold uppercase tracking-widest">Short URL</p>
        </div>
        <div class="flex items-center gap-3">
          <a 
            :href="link.shortUrl" 
            target="_blank"
            @click="handleClick"
            class="text-blue-600 hover:text-blue-800 font-bold truncate transition-colors decoration-2 underline-offset-4 hover:underline"
          >
            {{ link.shortUrl }}
          </a>
          <CopyButton :text="link.shortUrl" />
        </div>
      </div>
      
      <div class="flex items-center gap-6">
        <div class="text-left md:text-right">
          <p class="text-blue-900/40 text-xs font-bold uppercase tracking-widest mb-1">Clicks</p>
          <div class="flex items-center justify-end gap-2">
            <span class="text-2xl font-black text-blue-950">{{ link.clicks }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-500"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
          </div>
        </div>

        <button
          @click="openConfirmModal"
          class="p-3 rounded-2xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
          title="Delete Link"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        </button>
      </div>
      
    </div>
  </div>

  <ConfirmDelete 
    v-model="showConfirmModal" 
    :link="link" 
    @confirm="handleDelete"
  />
</template>

<script setup>
import { ref } from 'vue';
import { useStore } from 'vuex';
import CopyButton from './CopyButton.vue';
import ConfirmDelete from './ConfirmDelete.vue';

const props = defineProps(['link']);
const store = useStore();
const showConfirmModal = ref(false);

const handleClick = () => {
  store.dispatch('trackClick', props.link.shortCode);
  window.open(props.link.originalUrl, '_blank');
};

const openConfirmModal = () => {
  showConfirmModal.value = true;
};

const handleDelete = (linkToDelete) => {
  store.dispatch('deleteLink', linkToDelete.id);
};
</script>