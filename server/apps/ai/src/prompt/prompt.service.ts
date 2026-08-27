import { Injectable } from '@nestjs/common';
import { ResponseService } from '@libs/shared';
import { chatMode } from './prompt.mode';

@Injectable()
export class PromptService {
  constructor(private readonly responseService: ResponseService) {}

  findAll() {
    // 返回所有对话模式，并过滤提示词
    return this.responseService.success(chatMode.map(item => {
      return {
        id: item.id,
        role: item.role,
        label: item.label
      }
    }));
  }
}
