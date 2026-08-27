import { Controller, Get, Post, Body, Res, Query } from '@nestjs/common';
import type { Response } from 'express';
import type { ChatDto, ChatRoleType } from '@en/common/chat';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async create(@Body() createChatDto: ChatDto, @Res() res: Response) {
    // 设置返回的格式为SSE 流式输出
    res.setHeader('Content-Type', 'text/event-stream'); // 流式输出
    res.setHeader('Cache-Control', 'no-cache'); // 不缓存
    res.setHeader('Connection', 'keep-alive'); // 保持连接

    const stream = await this.chatService.streamCompletion(createChatDto);
    for await (const chunk of stream) {
      const [ msg ] = chunk

      // 深度思考返回的内容不在content中，在additional_kwargs.reasoning_content中
      const thinkMsg = msg.additional_kwargs?.reasoning_content ?? ''; // 深度思考返回的内容
      if (thinkMsg) {
        res.write(`data: ${JSON.stringify({content: thinkMsg, role: 'ai', type: 'reasoning'})}\n\n`);
      }

      const content = msg.content ?? ''; // 普通对话返回的内容
      if (content) {
        res.write(`data: ${JSON.stringify({content, role: 'ai', type: 'chat'})}\n\n`);
      }
    }
    res.end();
  }

  @Get('history')
  findAll(@Query('userId') userId: string, @Query('role') role: ChatRoleType) {
    return this.chatService.findHistory(userId, role);
  }
}
