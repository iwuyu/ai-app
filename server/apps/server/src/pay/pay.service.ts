import { Injectable } from '@nestjs/common';
import { PrismaService, PayService as SharedPayService, ResponseService } from '@libs/shared';
import type { CreatePayDto } from '@en/common/pay';
import type { TokenPayload } from '@en/common/user';
import * as nanoid from 'nanoid';
import dayjs from 'dayjs';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { TradeStatus } from '@libs/shared/generated/prisma/enums';
import { SocketGateway } from '../socket/socket.gateway';

@Injectable()
export class PayService {
  constructor(
    private readonly responseService: ResponseService,
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly sharedPayService: SharedPayService,
    private readonly socketGateway: SocketGateway
  ) {}

  private createTradeNo() {
    const prefix = 'WX'; // 订单号前缀
    return `${prefix}-${nanoid.nanoid(12)}`;
  }

  async create(createPayDto: CreatePayDto, user: TokenPayload) {
    // 购买过的课程不能重复购买
    const courseRecord = await this.prismaService.courseRecord.findFirst({
      where: {
        userId: user.userId, // 用户ID
        courseId: createPayDto.courseId, // 课程ID
      },
    });
    if (courseRecord) {
      return this.responseService.error(null, '您已购买过该课程');
    }
    const result = await this.prismaService.$transaction(async (tx) => {
      // 创建订单表 此时状态为未支付
      const outTradeNo = this.createTradeNo();
      await tx.paymentRecord.create({
        data: {
          userId: user.userId, // 用户ID
          outTradeNo, // 订单号
          amount: createPayDto.total_amount, // 支付金额
          subject: createPayDto.subject, // 支付主题
          body: createPayDto.body, // 支付内容
        },
      });
      // 调用支付宝SDK发起支付，返回支付链接
      const dateTime = dayjs().add(15, 'minute'); // 当前时间 + 15分钟
      const payUrl = this.sharedPayService.getAlipaySdk().pageExecute("alipay.trade.page.pay", 'GET', {
        bizContent: {
          out_trade_no: outTradeNo, // 订单号
          total_amount: createPayDto.total_amount, // 支付金额
          subject: createPayDto.subject, // 支付主题
          body: JSON.stringify({
            courseId: createPayDto.courseId, // 课程ID
            userId: user.userId, // 用户ID
          }), // 支付内容
          product_code: 'FAST_INSTANT_TRADE_PAY', // 商品编码
          time_expire: dateTime.format('YYYY-MM-DD HH:mm:ss'), // 过期时间
        }, 
        notify_url: `${this.configService.get('ALIPAY_NOTIFY_URL')!}/api/v1/pay/notify`, // 通知URL
      });
      return {
        payUrl, // 支付链接
        timeExpire: dateTime.toDate().getTime(), // 过期时间戳
      };
    });
    return this.responseService.success(result);
  }

  async notify(req: Request) {
    // console.log(req.body);
    this.prismaService.$transaction(async (tx) => {
      // 更新支付库 支付时间 + 支付宝交易号 + 支付状态
      const paymentRecord = await tx.paymentRecord.update({
        where: {
          outTradeNo: req.body.out_trade_no,
        },
        data: {
          tradeNo: req.body.trade_no, // 支付宝交易号
          tradeStatus: TradeStatus.TRADE_SUCCESS, // 支付状态变更为成功
          sendPayTime: dayjs(req.body.gmt_payment).toDate(), // 支付时间
        },
      })

      // 创建我的课程
      const body = JSON.parse(req.body.body) as { courseId: string, userId: string };
      await tx.courseRecord.create({
        data: {
          userId: body.userId, // 用户ID
          courseId: body.courseId, // 课程ID
          isPurchased: true, // 是否购买
          paymentRecordId: paymentRecord.id, // 支付记录id
        },
      })
      // 通知前端socket支付成功
      this.socketGateway.emitPaymentSuccess(body.userId);
    })
    return true;
  }
}
