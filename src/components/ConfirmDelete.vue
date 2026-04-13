<template>
  <div v-if="show" class="fixed inset-0 flex items-center justify-center z-50 p-4">
    <div class="absolute inset-0 bg-blue-950/40 backdrop-blur-md" @click="close"></div>
    
    <div class="relative bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-[0_30px_70px_-15px_rgba(30,58,138,0.3)] border border-blue-50">
      <div class="text-center">
        <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-[1.5rem] bg-red-50 mb-6">
          <svg class="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        
        <h3 class="text-2xl font-black text-blue-950 mb-3 tracking-tight">Delete Link</h3>
        
        <p class="text-blue-900/50 text-sm leading-relaxed mb-8">
          Are you sure you want to delete this shortened link?<br>
          <span class="font-bold text-blue-900 break-all">{{ link?.originalUrl }}</span>
        </p>
        
        <div class="flex flex-col gap-3">
          <button
            @click="confirm"
            class="w-full px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl transition-all font-black uppercase tracking-widest text-xs shadow-lg shadow-red-200"
          >
            Delete Permanently
          </button>
          
          <button
            @click="close"
            class="w-full px-6 py-4 bg-transparent hover:bg-blue-50 text-blue-900/40 hover:text-blue-900 rounded-2xl transition-all font-bold uppercase tracking-widest text-xs"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, watch } from 'vue';

const props = defineProps(['modelValue', 'link']);
const emit = defineEmits(['update:modelValue', 'confirm', 'close']);

const show = ref(props.modelValue);

watch(() => props.modelValue, (newVal) => {
  show.value = newVal;
});

const close = () => {
  show.value = false;
  emit('update:modelValue', false);
  emit('close');
};

const confirm = () => {
  emit('confirm', props.link);
  close();
};
</script>