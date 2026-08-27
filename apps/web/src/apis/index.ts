import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { useUserStore } from '@/stores/user'
import { refreshTokenApi } from './auth'

export const uploadUrl = import.meta.env.DEV ? 'http://192.168.5.58:9000' : 'https://ai-app.nezha.cn'

export const socketUrl = import.meta.env.DEV ? 'ws://localhost:3000' : 'ws://ai-app.nezha.cn'

export const timeout = 50000
let isRefreshing = false // 是否正在刷新token中
let requestQueue: ((newAccessToken: string) => void)[] = [] // 存储失败的请求

export const serverApi = axios.create({
  baseURL: '/api/v1',
  timeout,
})

// 请求拦截器
serverApi.interceptors.request.use(config => {
    const userStore = useUserStore()
    if (userStore.getAccessToken) {
      config.headers['Authorization'] = `Bearer ${userStore.getAccessToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 响应拦截器
serverApi.interceptors.response.use(
  (res) => {
    return res.data
  },
  async (error) => {
    console.log('response code:', error.code)
    if (error.code == 'ERR_NETWORK') {
      ElMessage.error('网络连接失败，请稍后重试')
      return Promise.reject(error)
    }
    if (error.response.status !== 401) {
      ElMessage.error('服务异常，请稍后重试')
      return Promise.reject(error)
    }
    // catch 401 error, try to refresh token
    const userStore = useUserStore()
    const accessToken = userStore.getAccessToken
    const refreshToken = userStore.getRefreshToken
    const originRequest = error.config
    if (!accessToken || !refreshToken) {
      userStore.logout() // 清空用户信息
      router.replace('/') // 跳转到首页
      ElMessage.error('登录过期，请重新登录')
      return Promise.reject(error)
    }
    // 避免重复刷新token
    if (isRefreshing) {
      return new Promise((resolve) => {
        requestQueue.push((newAccessToken: string) => {
          originRequest.headers['Authorization'] = `Bearer ${newAccessToken}`
          resolve(serverApi(originRequest))
        })
      })
    }

    // 刷新token
    isRefreshing = true
    try {
      const newToken = await refreshTokenApi({ refreshToken })
      if (newToken.success) {
        userStore.updateToken(newToken.data)
      } else {
        userStore.logout() // 清空用户信息
        router.replace('/') // 跳转到首页
        ElMessage.error('登录已过期，请重新登录')
        return Promise.reject(error)
      }
      // 重新发送请求
      const newAccessToken = newToken.data.accessToken
      requestQueue.forEach(callback => callback(newAccessToken))
      return serverApi(originRequest)
    } catch (error) {
      return Promise.reject(error)
    } finally {
      requestQueue = [] // 清空队列
      isRefreshing = false // 刷新token完成
    }
  }
)

export const aiApi = axios.create({
  baseURL: '/ai/v1',
  timeout,
})

aiApi.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    return Promise.reject(error)
  },
)

export interface Response<T = any> {
  timestamp: string
  path: string
  message: string
  code: number
  success: boolean
  data: T
}
