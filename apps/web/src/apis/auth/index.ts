import axios from 'axios'
import type { Response } from '../index'
import type { Token } from '@en/common/user'

// 为什么要分开：隔离起来，防止死循环
// 隔离后，这个接口是不会携带访问Token的，因为token是在serverApi中携带的，这里不需要
// 安全策略
const refreshServer = axios.create({
  baseURL: '/api/v1',
  timeout: 50000,
})

// 响应拦截器
refreshServer.interceptors.response.use(
  (res) => {
    return res.data
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 导出刷新Token接口
export const refreshTokenApi = (data: Omit<Token, 'accessToken'>) => {
  return refreshServer.post('/user/refresh-token', data) as Promise<Response<Token>>
}