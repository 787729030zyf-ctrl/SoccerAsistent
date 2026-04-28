<template>
  <div :class="['flex w-full', role === 'user' ? 'justify-end' : 'justify-start']">
    <div :class="[
      'max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm md:text-base shadow-sm',
      role === 'user' ? 'bg-emerald-600 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
    ]">
      {{ content }}
    </div>
  </div>
</template>

<script setup>
defineProps(['role', 'content']);
</script>