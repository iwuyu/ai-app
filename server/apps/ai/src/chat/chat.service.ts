import { Injectable, OnModuleInit } from '@nestjs/common';
import { PostgresSaver } from '@langchain/langgraph-checkpoint-postgres';
import { createAgent } from 'langchain';
import type { AIMessageChunk, ReactAgent } from 'langchain';
import { ChatRoleType, ChatDto } from '@en/common/chat';
import { createDeepseek, createCheckpoint, createDeepseekReasoner, createBochaSeach } from '../llm/llm.config';
import { chatMode } from '../prompt/prompt.mode';
import { ResponseService } from '@libs/shared';

@Injectable()
export class ChatService implements OnModuleInit {
  constructor(private responseService: ResponseService) {}

  private checkpointer: PostgresSaver;

  async onModuleInit() {
    // 1. 初始化checkpoint
    this.checkpointer = await createCheckpoint(); // 幂等性

    // 2. 创建多个Agent
    // for (const mode of chatMode) {
    //   const agent = createAgent({
    //     model: createDeepseek(), // 模型
    //     systemPrompt: mode.prompt, // 提示词
    //     checkpointer: this.checkpointer, // 检查点
    //   })
    //   this.agents.set(mode.role, agent);
    // }
  }

  // 流式输出
  async streamCompletion(createChatDto: ChatDto) {
    const promptObject = chatMode.find(item => item.role === createChatDto.role);
    if (!promptObject) {
      throw new Error(`mode not found`);
    }
    // 获取基础提示词
    let prompt = promptObject.prompt;

    // 如果开启了联网搜索，需要增强提示词（基础提示词 + 搜索结果）
    if (createChatDto.webSearch) {
      const searchPrompt = await createBochaSeach(createChatDto.content);
      prompt += `请根据以下搜索结果回答问题：${searchPrompt}(并且返回你参考的网站名称)，用户问题：${createChatDto.content}`;
    }

    // 模型
      let model: ReturnType<typeof createDeepseek>;
      // 如果开启了深度思考，使用深度思考模型
    if (createChatDto.deepThink) {
      model = createDeepseekReasoner();
    }else {
      // 否则使用默认对话模型
      model = createDeepseek();
    }

    // 创建Agent
    const agent = createAgent({
      model, // 模型
      systemPrompt: prompt, // 提示词
      checkpointer: this.checkpointer, // 检查点
    })

    // 组装消息格式
    const thread_id = `${createChatDto.userId}-${createChatDto.role}`;
    const stream = agent.stream({
      messages: [
        { role: 'human', content: createChatDto.content },
      ]
    }, {
      streamMode: 'messages', // 流式输出模式
      configurable: { thread_id } // 用于做会话隔离 + 历史记录存储
    });

    return stream;
  }


  async findHistory(userId: string, role: ChatRoleType) {
    const messages = await this.checkpointer.get({
      configurable: { thread_id: `${userId}-${role}` }
    });
    const list = messages?.channel_values?.messages as AIMessageChunk[];
    if (!list) {
      return this.responseService.success([]);
    }
    return this.responseService.success(list.map(item => ({
      role: item.type, // 如果历史记录为空，则返回空数组
      content: item.content,
      reasoning: item.additional_kwargs?.reasoning_content, // 返回深度思考的内容
    })));
  }
}