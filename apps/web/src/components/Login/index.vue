<template>
  <div v-if="isShowLogin" class="fixed inset-0 bg-black opacity-30 filter blur-sm z-40"></div>
  <transition name="fade">
    <div v-if="isShowLogin" class="fixed inset-30  flex items-center justify-center z-50">
      <div class="min-w-[1000px] h-[700px] bg-white rounded-[20px] shadow-2xl overflow-hidden flex">
        <!-- 左侧 3D 模型区域 -->
        <ModelViewer ref="modelViewerRef" @changeType="changeType" />
        <!-- 右侧登录表单区域 -->
        <div class="w-[400px] flex flex-col justify-center px-12 py-10 bg-white">
          <LoginForm v-if="loginType === 'login'" />
          <RegisterForm v-else />
        </div>
      </div>
  </div>
  </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLogin } from '@/hooks/useLogin'
import type { LoginType } from './type'
import ModelViewer from './ModelViewer.vue'
import LoginForm from './LoginForm.vue'
import RegisterForm from './RegisterForm.vue'

const { isShowLogin, hide } = useLogin()

const loginType = ref<LoginType>('login')

const changeType = (type: LoginType) => {
  loginType.value = type
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hide()
  }
})
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: scale(0.5);
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
    transform: scale(1);
}
</style>
