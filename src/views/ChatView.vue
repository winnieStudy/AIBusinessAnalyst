<template>
  <div class="chat-container">
    <div class="chat-box">
      <div v-for="(msg, index) in messages" :key="index" class="chat-item">
        <div :class="msg.role">{{ msg.content }}</div>
      </div>
    </div>
    <div class="input-box">
      <el-input
        v-model="input"
        placeholder="请输入分析问题..."
        @keyup.enter="sendMessage"
      />
      <el-button type="primary" @click="sendMessage">发送</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const input = ref('')
const messages = ref<Message[]>([])

async function sendMessage() {
  if (!input.value.trim()) return
  messages.value.push({ role: 'user', content: input.value })
  const question = input.value
  input.value = ''

}
</script>

<style scoped lang="less">
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 20px;
}
.chat-box {
  flex: 1;
  overflow-y: auto;
}
.user {
  text-align: right;
  color: #333;
}
.assistant {
  text-align: left;
  color: #409eff;
}
.input-box {
  display: flex;
  gap: 10px;
}
</style>
