<template>
  <div class="w-[1200px] mx-auto flex mt-10">
    <Conversations @onGetRole="getRole" />
    <Bubble :list="list" @onSendMessage="sendMessage" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { getChatHistory } from '@/apis/chat'
import { sse, CHAT_URL } from '@/apis/sse'
import type { ChatDto, ChatMessageList, ChatRoleType, ChatMessage } from '@en/common/chat'
import { useUserStore } from '@/stores/user'
import Conversations from './components/Conversations.vue'
import Bubble from './components/Bubble.vue'

const userStore = useUserStore()

const list = ref<ChatMessageList>([])

const curRole = ref<ChatRoleType>('normal')

const userId = userStore.user?.id

const getRole = async (role: ChatRoleType) => {
  const res = await getChatHistory(userId!, role)
  curRole.value = role
  list.value = res.data
}

const sendMessage = (message: string, deepThink: boolean, webSearch: boolean) => {
  list.value.push({ role: 'human', content: message, type: 'chat' }) // 先添加用户消息到列表
  const length = list.value.push({ role: 'ai', content: '', reasoning: '', type: 'chat' }) // 先添加AI空白消息到列表
  sse<ChatMessage, ChatDto>(CHAT_URL, "POST", { 
    deepThink,
    webSearch,
    role: curRole.value,
    content: message,
    userId: userId!
  }, (data) => {
    if (data.type === 'reasoning') {
      list.value[length - 1].reasoning += data.content
    } else if (data.type === 'chat') {
      list.value[length - 1].content += data.content
    }
  })
}
</script>