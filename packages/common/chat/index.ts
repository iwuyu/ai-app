// 聊天角色
export type ChatRole = 'human' | 'ai'; // 角色：human 用户，ai 机器人

// 聊天角色类型
export type ChatRoleType = 'normal' | 'master' | 'business' | 'qilin' | 'nezha'; // 角色类型

// 消息类型
export type ChatMessageType = 'reasoning' | 'chat'; // webSearch: 联网搜索 reasoning: 推理 chat: 聊天

// 聊天消息
export type ChatMessage = {
  role: ChatRole;
  content: string; // 聊天内容
  reasoning?: string; // 推理内容
  type: ChatMessageType; // reasoning: 深度思考的状态 chat: 聊天的状态
}

// 聊天消息列表
export type ChatMessageList = ChatMessage[]

// 消息模式对象
export type ChatMode = {
  label: string;
  id: string;
  role: ChatRoleType;
}

// 消息模式列表
export type ChatModeList = ChatMode[]

// 发送消息
export type ChatDto = {
  deepThink: boolean; // 是否深度思考
  webSearch: boolean; // 是否联网搜索
  role: ChatRoleType; // 角色
  content: string; // 消息内容
  userId: string; // 用户ID
}

// 会话隔离：线程id = userId-role 例如:userId：123 role:normal -> 线程id:123-normal