<template>
  <header class="flex items-center h-20 border-b border-gray-200 justify-center sticky top-0 bg-white z-10">
    <div class="w-[1200px] mx-auto flex items-center justify-between">
      <div
        class="text-2xl font-bold bg-indigo-700 text-white rounded-[10px] px-2 py-1 w-10 flex items-center justify-center h-10 ">
        E
      </div>
      <div class="text-2xl font-bold">English App</div>
      <template v-for="menu in menus" :key="menu.path">
        <div @click="handleMenuClick(menu)" :class="isActive(menu.path)"
          class="flex items-center gap-2 cursor-pointer rounded-[10px] px-2 py-1">
          <el-icon>
            <component :is="menu.icon" />
          </el-icon>
          <span>{{ menu.name }}</span>
        </div>
      </template>
      <div class="flex items-center gap-2 bg-blue-200 text-blue-700 rounded-full px-2 py-1"><el-icon>
          <Sunny />
        </el-icon> <span class="font-bold text-sm">{{ userStore.user?.dayNumber ?? 0 }}</span></div>
      <div class="flex items-center gap-2 bg-amber-200 text-amber-700 rounded-full px-2 py-1"><el-icon>
          <Star />
        </el-icon> <span class="font-bold text-sm">{{ userStore.user?.wordNumber ?? 0 }}</span></div>
      <el-popover placement="bottom" width="340">
        <Profile />
        <template #reference>
          <div class="flex items-center gap-2 border-l cursor-pointer border-gray-200 pl-4">
            <img class="w-10 h-10 rounded-full ml-2 mr-2" :src="avatar" />
            <span @click="showLogin" class="text-sm font-bold cursor-pointer">{{ userStore.user?.name ?? '游客' }}</span>
          </div>
        </template>
      </el-popover>
    </div>
  </header>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
import { HomeFilled, MagicStick, Notebook, Reading, Setting, Sunny, Star } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useLogin } from '@/hooks/useLogin'
import { useAvatar } from '@/hooks/useAvatar'
import Profile from '../Profile/index.vue'

const { login } = useLogin()

const userStore = useUserStore()

const { avatar } = useAvatar()

const router = useRouter()

const menus = [
  { name: '主页', path: '/', icon: HomeFilled, isAuth: false },
  { name: 'AI', path: '/chat/index', icon: MagicStick, isAuth: true },
  { name: '词库', path: '/word-book/index', icon: Notebook, isAuth: false },
  { name: '课程', path: '/courses/index', icon: Reading, isAuth: false },
  { name: '设置', path: '/setting/index', icon: Setting, isAuth: true }
]

const isActive = (path: string) => {
  return router.currentRoute.value.path === path ? 'bg-blue-200 text-blue-700' : 'text-gray-500 hover:bg-blue-200 hover:text-blue-700'
}

const showLogin = () => {
  login().then(res => {

  })
}

const handleMenuClick = async (menu: { path: string, isAuth: boolean }) => {
  if (menu.isAuth && !userStore.user) {
    await login()
    if (userStore.user) {
      router.push(menu.path)
    }
    return
  }
  router.push(menu.path)
}
</script>