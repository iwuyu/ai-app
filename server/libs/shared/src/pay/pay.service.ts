import { Injectable, OnModuleInit } from '@nestjs/common';
import { AlipaySdk } from 'alipay-sdk';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PayService implements OnModuleInit {
  constructor(private configService: ConfigService) { }
  public alipaySdk: AlipaySdk;

  async onModuleInit() {
    // 初始化支付服务
    this.alipaySdk = new AlipaySdk({
      // 设置应用 ID
      appId: this.configService.get<string>('ALIPAY_APP_ID')!,
      // 设置应用私钥
      privateKey: this.configService.get<string>('ALIPAY_PRIVATE_KEY')!,
      // 设置支付宝公钥
      alipayPublicKey: this.configService.get<string>('ALIPAY_PUBLIC_KEY')!,
      // 支付宝网关地址
      gateway: this.configService.get<string>('ALIPAY_GATEWAY')!,
    });
  }

  getAlipaySdk() {
    return this.alipaySdk;
  }
}
