<template>
  <header class="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
    <div class="flex items-center gap-2">
      <div class="bg-emerald-100 p-1.5 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="m6.7 6.7 10.6 10.6"></path>
          <path d="m6.7 17.3 10.6-10.6"></path>
          <path d="M12 2v20"></path>
          <path d="M2 12h20"></path>
        </svg>
      </div>
      <div>
        <h1 class="text-base md:text-lg font-bold text-slate-800 leading-tight">
          足球助手
        </h1>
        <p class="text-[10px] md:text-xs text-slate-500 flex items-center gap-1">
          <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
          AI Agent 实时在线
        </p>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <button @click="refreshPage" class="p-2 text-slate-400 hover:text-slate-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup>
const refreshPage = () => {
  if (confirm('是否清空当前对话记录？')) {
    window.location.reload()
  }
}
</script>

<style scoped>
/* 可以在这里添加组件特有的样式 */
</style>