<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <div class="bg-white p-7 rounded-3xl shadow-[0_10px_30px_-10px_rgba(30,58,138,0.15)] border border-blue-50/50">
      <div class="flex items-center gap-4 mb-3">
        <div class="p-3 bg-blue-100/70 rounded-full text-blue-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
        </div>
        <p class="text-blue-900/60 text-xs font-semibold uppercase tracking-widest">Total Links</p>
      </div>
      <p class="text-5xl font-extrabold text-blue-950 tracking-tight">{{ totalLinks }}</p>
    </div>
    
    <div class="bg-blue-600 p-7 rounded-3xl shadow-[0_15px_35px_-10px_rgba(30,58,138,0.4)] relative overflow-hidden group">
      <div class="absolute inset-0 bg-blue-700 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></div>
      <div class="relative z-10">
        <div class="flex items-center gap-4 mb-3">
          <div class="p-3 bg-blue-500 rounded-full text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </div>
          <p class="text-blue-100/70 text-xs font-semibold uppercase tracking-widest">Total Clicks</p>
        </div>
        <div class="flex items-baseline gap-2">
          <p class="text-5xl font-extrabold text-white tracking-tight">{{ totalClicks }}</p>
          <p class="text-blue-200 text-sm font-medium">CTR</p>
        </div>
      </div>
    </div>
    
    <div class="bg-white p-7 rounded-3xl shadow-[0_10px_30px_-10px_rgba(4,120,87,0.12)] border border-emerald-50/50">
      <div class="flex items-center gap-4 mb-3">
        <div class="p-3 bg-emerald-100 text-emerald-700 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <p class="text-emerald-950/60 text-xs font-semibold uppercase tracking-widest">Avg Clicks/Link</p>
      </div>
      <div class="flex items-baseline gap-2">
        <p class="text-5xl font-extrabold text-emerald-950 tracking-tight">{{ avgClicks }}</p>
        <span class="text-emerald-500 text-sm font-bold">+12%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();

const totalLinks = computed(() => store.state.links.length);
const totalClicks = computed(() => store.getters.totalClicks);
const avgClicks = computed(() => {
  if (totalLinks.value === 0) return 0;
  return Math.round(totalClicks.value / totalLinks.value);
});
</script>