import { Injectable } from '@nestjs/common';
import { PrismaService, ResponseService } from '@libs/shared';

@Injectable()
export class LearnService {
  constructor(private readonly prismaService: PrismaService, private readonly responseService: ResponseService) {}

  async saveWordMaster(wordIds: string[], userId: string) {
    // 保存单词学习记录
    const wordBookRecords = wordIds.map((wordId) => ({
      wordId, // 单词id
      userId, // 用户id
      isMaster: true, // 是否学过
    }));
    await this.prismaService.wordBookRecord.createMany({
      data: wordBookRecords,
    });
    // 更新用户学习单词数量
    const user = await this.prismaService.user.update({
      where: {
        id: userId,
      },
      data: {
        wordNumber: {
          increment: wordIds.length, // 增加单词数量 10条
        },
      },
    });
    return this.responseService.success({
      wordNumber: user.wordNumber,
    });
  }

  async getWordList(id: string, userId: string) {
    // 如果没有购买课程，非法请求
    const courseRecord = await this.prismaService.courseRecord.findFirst({
      where: {
        courseId: id,
        userId,
        isPurchased: true,
      },
      include: {
        course: true,
      },
    });
    if (!courseRecord) {
      return this.responseService.error(null, '课程不存在');
    }
    const courseType = courseRecord.course.value;
    const wordList = await this.prismaService.wordBook.findMany({
      where: {
        [courseType]: true, // 课程类型为true： gk: true
        wordBookRecords: { // 已经学过的单词，不返回
          none: {
            userId,
          }
        }
      },
      skip: 0, // 跳过0条数据
      take: 10, // 取10条数据
      orderBy: {
        frq: 'desc', // 按频率排序 frq是数据库中的字段名
      },
    })
    return this.responseService.success(wordList);
  }
}
