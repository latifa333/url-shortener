<template>
  <div class="w-full">
    <div class="flex flex-col md:flex-row gap-4 p-2 bg-white rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(30,58,138,0.15)] border border-blue-50">
      <div class="flex-1 relative">
        <div class="absolute inset-y-0 left-5 flex items-center pointer-events-none text-blue-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
        </div>
        <input
          v-model="url"
          type="url"
          placeholder="https://example.com/very-long-url-to-shorten"
          class="w-full pl-14 pr-6 py-5 bg-transparent text-blue-950 placeholder:text-blue-200 focus:outline-none text-lg font-medium"
          @keyup.enter="handleSubmit"
        />
      </div>
      
      <button
        @click="handleSubmit"
        :disabled="loading"
        class="relative overflow-hidden group px-10 py-5 bg-blue-600 rounded-[1.5rem] text-white font-bold tracking-wide hover:shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)] transition-all disabled:opacity-50 flex items-center justify-center"
      >
        <div class="absolute inset-0 bg-blue-700 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
        <div class="relative z-10 flex items-center">
          <span v-if="loading" class="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin mr-3"></span>
          {{ loading ? 'Shortening...' : 'Shorten URL' }}
        </div>
      </button>
    </div>

    <div v-if="error" class="flex items-center gap-2 mt-4 ml-6 text-red-500 font-semibold text-sm">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
      {{ error }}
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const url = ref('');
const loading = ref(false);
const error = ref('');

const handleSubmit = async () => {
  if (!url.value.trim()) return;
  
  loading.value = true;
  error.value = '';
  
  try {
    await store.dispatch('shortenUrl', url.value);
    url.value = '';
  } catch (err) {
    error.value = 'Failed to shorten URL';
  } finally {
    loading.value = false;
  }
};
</script>