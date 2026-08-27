import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { WebResultUser, UserUpdate, Token } from '@en/common/user'

export const useUserStore = defineStore('user', () => {
  const user = ref<WebResultUser | null>(null)

  // 获取访问Token
  const getAccessToken = computed(() => user.value?.token.accessToken)

  // 获取刷新Token
  const getRefreshToken = computed(() => user.value?.token.refreshToken)

  // 更新Token
  const updateToken = (newToken: Token) => {
    user.value!.token = newToken
  }

  // 更新用户单词数量
  const updateUserWordNumber = (newNumber: number) => {
    user.value!.wordNumber = newNumber
  }

  // 获取用户信息
  const getUser = computed(() => user.value)

  // 设置用户信息
  const setUser = (userInfo: WebResultUser) => {
    user.value = userInfo
  }

  // 设置-更新用户信息
  const updateUser = (userInfo: UserUpdate) => {
    user.value!.name = userInfo.name
    user.value!.email = userInfo.email
    user.value!.address = userInfo.address
    user.value!.bio = userInfo.bio
    user.value!.avatar = userInfo.avatar
    user.value!.isTimingTask = userInfo.isTimingTask
    user.value!.timingTaskTime = userInfo.timingTaskTime
  }

  // 设置-读取用户信息
  const getUpdateUserInfo = computed<UserUpdate>(() => {
    return {
      name: user.value?.name || '',
      email: user.value?.email || '',
      address: user.value?.address || '',
      avatar: user.value?.avatar || '',
      bio: user.value?.bio || '',
      isTimingTask: user.value?.isTimingTask || false,
      timingTaskTime: user.value?.timingTaskTime || '',
    }
  })

  // 退出登录
  const logout = () => {
    user.value = null
  }

  return { user, setUser, getUser, logout, getAccessToken, getRefreshToken, updateToken, updateUser, getUpdateUserInfo, updateUserWordNumber }
}, {
  persist: true // 开启持久化
})
