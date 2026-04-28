<template>
  <div class="flex flex-col h-screen max-h-screen">
    <ChatHeader />

    <main class="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar" ref="scrollBox">
      <ChatMessage
        v-for="(msg, i) in messages"
        :key="i"
        :role="msg.role"
        :content="msg.content"
      />
      <div v-if="loading && isAILoadingFirstToken" class="ml-2 animate-pulse text-xs text-slate-400">
        正在思考中...
      </div>
    </main>

    <ChatInput @send="handleSend" :disabled="loading" />
  </div>
</template>

<script setup>
import { nextTick, ref } from 'vue';
import ChatHeader from './components/ChatHeader.vue';
import ChatMessage from './components/ChatMessages.vue';
import ChatInput from './components/ChatInput.vue';

const messages = ref([{ role: 'assistant', content: '你好！我是你的足球助手。' }]);
const loading = ref(false);
const isAILoadingFirstToken = ref(false); // 用于优化体验，区分“等待首字”和“正在输出”
const scrollBox = ref(null);
const sessionId = 'user';

// 自动滚动到底部
const scrollToBottom = async () => {
  await nextTick();
  if (!scrollBox.value) return;
  scrollBox.value.scrollTop = scrollBox.value.scrollHeight;
};

// 解析 SSE 返回的独立事件
const parseSseEvent = (eventText) => {
  const normalizedEvent = eventText.replace(/\r/g, '');
  const dataLine = normalizedEvent
    .split('\n')
    .find((line) => line.startsWith('data: '));

  if (!dataLine) return null;

  try {
    return JSON.parse(dataLine.slice(6));
  } catch (e) {
    return null; // 过滤解析异常
  }
};

const handleSend = async (query) => {
  // 1. 将用户问题放入消息列表
  messages.value.push({ role: 'user', content: query });
  
  // 2. 为 AI 预先创建一个空的消息对象，用于后续的流式拼接
  const aiMsgIndex = messages.value.push({ role: 'assistant', content: '' }) - 1;
  
  loading.value = true;
  isAILoadingFirstToken.value = true;
  await scrollToBottom();

  try {
    const response = await fetch('https://soccerasistent-rvqipzd6.edgeone.cool?eo_token=056dcc0240a324619c46df91796ab935&eo_time=1777381696/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, session_id: sessionId }),
    });

    if (!response.ok) throw new Error(`请求失败: ${response.status}`);
    if (!response.body) throw new Error('当前浏览器不支持流式读取');

    // 获取数据流 Reader
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    // 循环读取数据流块
    while (true) {
      const { done, value } = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });

      const normalizedBuffer = buffer.replace(/\r\n/g, '\n');
      const eventParts = normalizedBuffer.split('\n\n');

      // 将不完整的数据块留到下一次处理
      if (!done) {
        buffer = eventParts.pop() || '';
      } else {
        buffer = '';
      }

      for (const part of eventParts) {
        if (!part.trim()) continue;

        const payload = parseSseEvent(part);
        if (!payload) continue;

        if (payload.type === 'chunk' && payload.content) {
          isAILoadingFirstToken.value = false; // 收到首字，关闭等待动画
          messages.value[aiMsgIndex].content += payload.content; // 追加增量文本
          await scrollToBottom();
        }

        if (payload.type === 'error') {
          throw new Error(payload.content || '流式响应异常');
        }
      }

      if (done) break;
    }

    if (!messages.value[aiMsgIndex].content) {
      messages.value[aiMsgIndex].content = '本次没有收到模型返回内容。';
    }
  } catch (error) {
    messages.value[aiMsgIndex].content =
      error instanceof Error ? error.message : '网络连接超时，请检查后端服务。';
  } finally {
    loading.value = false;
    isAILoadingFirstToken.value = false;
    await scrollToBottom();
  }
};
</script>

<style>
/* 隐藏滚动条 */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
