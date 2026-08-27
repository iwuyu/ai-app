import { io, type Socket } from 'socket.io-client'
import { useUserStore } from '@/stores/user'
import { socketUrl } from '@/apis'

let socket: Socket | null = null

export const useSocket = () => {
  const userStore = useUserStore()
  // 链接socket
  const connect = () => {
    const userId = userStore.user?.id || ''
    if (!userId || socket) return
    socket = io(socketUrl, { 
      transports: ['websocket'], // 模式
      autoConnect: true, // 自动连接
      reconnection: true, // 自动重连
      reconnectionAttempts: 5, // 重连次数
      reconnectionDelay: 1000, // 重连延迟时间
      reconnectionDelayMax: 5000, // 最大重连时间
      timeout: 20000, // 超时时间
      query: { userId } 
    })
    // 热更新时，将socket实例挂载到import.meta.hot.data.socket上 为了treeShaking
    if (import.meta.hot) {
      import.meta.hot.data.socket = socket
    }
  }

  // 断开socket
  const disconnect = () => {
    if (!socket) return
    socket.disconnect() // 断开连接
    socket.removeAllListeners() // 移除所有事件监听
    socket = null // 重置socket为null
  }

  // 获取当前用户socket
  const getSocket = (): Socket | null => {
    if (socket) return socket
    if (import.meta.hot) {
      return import.meta.hot.data.socket
    }
    return null
  }

  return { connect, disconnect, getSocket }
};