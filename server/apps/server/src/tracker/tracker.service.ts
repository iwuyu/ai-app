import { Injectable } from '@nestjs/common';
import { PrismaService, ResponseService } from '@libs/shared';
import type { UvDto, PvDto, PerformanceDto, EventDto, ErrorDto, UpdateUvDto } from '@en/common/Tracker';

@Injectable()
export class TrackerService {
  constructor(private readonly prismaService: PrismaService, private readonly responseService: ResponseService) {}

  // 上报独立访客
  // upsert 如果不存在则创建，存在则更新
  async uv(body: UvDto) {
    const visitor = await this.prismaService.visitor.upsert({
      where: {
        anonymousId: body.anonymousId // 查询条件-匿名ID
      },
      create: {
        anonymousId: body.anonymousId, // 匿名ID
        userId: body.userId, // 用户ID
        browser: body.browser, // 浏览器
        os: body.os, // 操作系统
        device: body.device, // 设备
      },
      update: {
        userId: body.userId, // 用户ID
        browser: body.browser, // 浏览器
        os: body.os, // 操作系统
        device: body.device, // 设备
      },
      select: {
        id: true // 返回字段访客ID 访客ID为表ID，不是匿名ID
      },
    })
    return this.responseService.success(visitor.id)
  }

  // 更新独立访客信息
  async updateUv(body: UpdateUvDto) {
    await this.prismaService.visitor.update({
      where: {
        id: body.visitorId // 查询条件-访客ID
      },
      data: {
        userId: body.userId // 更新数据-userID
      },
    })
    return this.responseService.success(true)
  }

  // 上报性能指标
  async performance(body: PerformanceDto) {
    await this.prismaService.performanceEntry.create({
      data: {
        visitorId: body.visitorId, // 访客ID
        fp: body.fp, // FP 首次绘制时间
        fcp: body.fcp, // FCP 首次内容绘制时间
        lcp: body.lcp, // LCP 最大内容绘制时间
        inp: body.inp, // INP 交互性能指标
        cls: body.cls // CLS 累计布局偏移量
      },
    })
    return this.responseService.success(true)
  }

  // 上报页面访问
  async pv(body: PvDto) {
    await this.prismaService.pageView.create({
      data: {
        visitorId: body.visitorId, // 访客ID
        url: body.url, // 页面URL
        referrer: body.referrer, // 来源URL
        path: body.path // 页面路径
      },
    })
    return this.responseService.success(true)
  }

  // 上报用户行为
  async event(body: EventDto) {
    await this.prismaService.trackEvent.create({
      data: {
        visitorId: body.visitorId, // 访客ID
        event: body.event, // 事件类型
        payload: body.payload, // 事件数据
        url: body.url // 页面URL
      },
    })
    return this.responseService.success(true)
  }

  // 上报错误信息
  async error(body: ErrorDto) {
    await this.prismaService.errorEntry.create({
      data: {
        visitorId: body.visitorId, // 访客ID
        error: body.error, // 错误类型
        message: body.message, // 错误信息
        stack: body.stack, // 错误堆栈
        url: body.url, // 页面URL
      },
    })
    return this.responseService.success(true)
  }
}
