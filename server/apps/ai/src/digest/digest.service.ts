import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '@libs/shared';
import dayjs from 'dayjs';
import { createAgent } from 'langchain';
import { createDeepseek } from '../llm/llm.config';
import { tool } from '@langchain/core/tools'; // 引入langchain工具
import marked from 'marked';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';
import { digestQueueName } from './digest.queue';

@Injectable()
export class DigestService implements OnModuleInit {
  constructor(
    private readonly prismaService: PrismaService,
    @InjectQueue(digestQueueName.name) private readonly digestQueue: Queue,
  ) {}

  // 普通大模型只能输出文字，没办法进行查看代码、查看图片、连接数据库等操作
  // 大模型根据tool里的描述会自动选择要不要调用这个工具
  private queryTool() {
    return tool(async ({ userId }: { userId: string }) => {
      const user = await this.prismaService.user.findFirst({
        where: {
          id: userId,
        },
        select: {
          email: true,
          name: true,
          wordNumber: true,
          wordBookRecords: {
            where: {
              createdAt: {
                // 今天00:00:00 到 明天00:00:00
                gte: dayjs().startOf('day').toDate(),
                lte: dayjs().add(1, 'day').startOf('day').toDate(),
              },
            },
            select: {
              // 找到单词表
              word: {
                select: {
                  // 选择单词
                  word: true,
                },
              },
            },
          },
        },
      });
      return user;
    }, {
      name: 'queryTool', // 工具名称 且一定要语义化 不能重复
      description: '根据用户id查询用户学习的单词记录', // 会通过desc和name 选择是否调用这个工具
      // JSON Schema 是用来描述数据结构的，它可以用来验证数据是否符合要求
      // 这是给大模型看的 -> { userId: '123' }
      schema: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: '用户id',
          },
        },
        required: ['userId'],
      },
    })
  }

  async onModuleInit() {
    console.log('定时任务开始');
    this.digestQueue.add(digestQueueName.task.everyDayDigest, {}, {
      repeat: {
        pattern: '36 1 * * *', // 每天1点36分执行一次 cron表达式
      }
    })
  }
  async handleEmailDigest() {
    // 1. 筛选高质量用户（打开定时任务 + 定时任务有时间 + 今天有学过单词 + 邮箱不能为空）
    const usersIds = await this.prismaService.user.findMany({
      where: {
        isTimingTask: true, // 打开定时任务
        timingTaskTime: {
          not: '',
        },
        email: {
          not: null,
        },
        wordBookRecords: {
          some: {
            createdAt: {
              gte: dayjs().startOf('day').toDate(),
              lte: dayjs().add(1, 'day').startOf('day').toDate(),
            },
          },
        },
      },
      select: {
        id: true,
        timingTaskTime: true,
        email: true
      },
    });

    for (const user of usersIds) {

      const agent = createAgent({
        model: createDeepseek(),
        tools: [this.queryTool()],
        systemPrompt: '你是一个单词记忆助手，根据用户信息和单词记录，生成单词记忆报告',
      });

      const result = await agent.invoke({
        messages: [
          { role: 'user', content: `查询用户信息，并且根据用户id关联单词记录表，查询出用户今天的单词记录，用户id为${user.id}，过滤掉敏感信息` },
        ]
      });

      const content = result.messages.at(-1)?.content;

      if (content) {
        const html = await marked.parse(content as string);

        const [hour, minute, second] = user.timingTaskTime.split(':').map(Number);
        const target = dayjs().startOf('day').set('hour', hour).set('minute', minute).set('second', second);

        let delay = target.diff(dayjs());
        console.log('delay', delay);

        if (delay <= 0) {
          delay = 0
        }

        this.digestQueue.add(digestQueueName.task.emailDigest, {
          userId: user.id,
          text: html,
          email: user.email,
        }, {
          delay: delay,
        })
      }
    }
  }
}
