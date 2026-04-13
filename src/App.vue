<template>
  <div class="min-h-screen bg-[#F8FAFC]">
    <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-blue-50">
      <div class="max-w-5xl mx-auto px-6 py-5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
            </div>
            <div>
              <h1 class="text-2xl font-black text-blue-950 leading-none tracking-tight">
                ShortLink
              </h1>
              <p class="text-blue-900/40 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
                Pro Analytics Edition
              </p>
            </div>
          </div>
          
          <div class="hidden md:flex items-center gap-6">
            <span class="text-blue-900/30 text-xs font-bold uppercase tracking-widest">Shorten</span>
            <span class="text-blue-900/30 text-xs font-bold uppercase tracking-widest">Track</span>
            <span class="text-blue-900/30 text-xs font-bold uppercase tracking-widest">Share</span>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-5xl mx-auto px-6 py-12">
      <div class="mb-12">
        <UrlInput />
      </div>

      <div class="space-y-12">
        <section>
          <StatsPanel />
        </section>

        <section>
          <HistoryList />
        </section>
      </div>
    </main>

    <div v-if="showToast" class="fixed bottom-8 right-8 bg-blue-950 text-white px-6 py-4 rounded-[2rem] shadow-2xl shadow-blue-900/20 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div class="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <span class="font-bold text-sm tracking-wide">Link copied to clipboard!</span>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useStore } from 'vuex';
import UrlInput from './components/UrlInput.vue';
import StatsPanel from './components/StatsPanel.vue';
import HistoryList from './components/HistoryList.vue';

const store = useStore();
const showToast = ref(false);

onMounted(() => {
  store.commit('CLEAR_ERROR');
});
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
</style>