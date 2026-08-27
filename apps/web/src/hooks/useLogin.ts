import { ref, inject } from 'vue'
import { IS_SHOW_LOGIN } from '@/components/Login/type'
import { useUserStore } from '@/stores/user'
import router from '@/router'


export const useLogin = () => {
  const isShowLogin = inject(IS_SHOW_LOGIN, ref(false))

  const userStore = useUserStore()

  const login = () => {
    return new Promise((resolve, reject) => {
      if (userStore.user) {
        resolve(true)
      } else {
        isShowLogin.value = true
        reject(false)
      }
    })
  }

  const logout = () => {
    userStore.logout()
    router.push('/')
  }

  const hide = () => {
    isShowLogin.value = false
  }
  
  return {
    isShowLogin,
    login,
    logout,
    hide,
  }
}