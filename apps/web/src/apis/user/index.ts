import { serverApi, type Response } from '..'
import type { UserLogin, UserRegister, WebResultUser, UserUpdate } from '@en/common/user'

// 登录
export const login = async (params: UserLogin): Promise<Response<WebResultUser>> => {
  return serverApi.post('/user/login', params) as Promise<Response<WebResultUser>>
}

// 注册
export const register = async (params: UserRegister): Promise<Response<WebResultUser>> => {
  return serverApi.post('/user/register', params ) as Promise<Response<WebResultUser>>
}

// 上传头像
export const uploadAvatar = async (file: FormData) => {
  return serverApi.post('/user/upload-avatar', file) as Promise<Response<{ previewUrl: string, databaseUrl: string }>>
}

// 更新用户信息
export const updateUser = async (params: UserUpdate): Promise<Response<WebResultUser>> => {
  return serverApi.post('/user/update-user', params) as Promise<Response<WebResultUser>>
}
