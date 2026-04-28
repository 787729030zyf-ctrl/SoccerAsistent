<template>
  <footer class="bg-white border-t p-3 pb-6 md:pb-4">
    <div class="flex items-end gap-2 max-w-4xl mx-auto">
      <textarea
        v-model="text"
        rows="1"
        @input="autoResize"
        placeholder="输入足球问题..."
        class="flex-1 bg-slate-100 rounded-2xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
      ></textarea>
      <button 
        @click="emitSend"
        :disabled="!text.trim() || disabled"
        class="bg-emerald-600 text-white p-2.5 rounded-full disabled:opacity-50"
      >
        <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
      </button>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';
const props = defineProps(['disabled']);
const emit = defineEmits(['send']);
const text = ref('');

const autoResize = (e) => {
  e.target.style.height = 'auto';
  e.target.style.height = e.target.scrollHeight + 'px';
};

const emitSend = () => {
  emit('send', text.value);
  text.value = '';
};
</script>