import { Injectable, OnModuleInit } from '@nestjs/common';
import * as Minio from 'minio';
import { ConfigService } from '@nestjs/config'; // 操作环境变量

@Injectable()
export class MinioService implements OnModuleInit {
  private readonly minioClient: Minio.Client; // Minio客户端

  constructor(private readonly configService: ConfigService) {
    this.minioClient = new Minio.Client({
      endPoint: this.configService.get<string>('MINIO_ENDPOINT')!, // Minio地址
      port: Number(this.configService.get('MINIO_PORT')), // Minio端口
      useSSL: !!Number(this.configService.get<boolean>('MINIO_USE_SSL')), // 是否使用SSL
      accessKey: this.configService.get<string>('MINIO_ACCESS_KEY')!, // Minio访问密钥
      secretKey: this.configService.get<string>('MINIO_SECRET_KEY')!, // Minio密密钥
    });
  }

  // nest 生命周期-模块初始化时调用
  async onModuleInit() {
    // 读取桶名
    const bucket = this.configService.get<string>('MINIO_BUCKET')!;
    // 检查桶是否存在
    const exists = await this.minioClient.bucketExists(bucket);
    if (!exists) {
      // 如果桶不存在，创建桶
      await this.minioClient.makeBucket(bucket);
      // 创建成功后，连接Minio
      await this.minioClient.setBucketPolicy(bucket, JSON.stringify({
        "Version": "2012-10-17", // 策略语言版本，类似于http版本 例：http1.1，http2.0；这个值固定即可
        "Statement": [
          {
            "Sid": "PublicReadObject", // 给这个规则去一个名字 可自定义
            "Effect": "Allow", // Allow:允许访问，Deny:拒绝访问
            "Principal": "*", // 任何用户都可以访问
            "Action": "s3:GetObject", // 允许浏览器获取对象
            "Resource": `arn:aws:s3:::${bucket}/*` // 允许访问桶中的所有对象
          }
        ]
      }));
    }
  }

  // 获取Minio客户端
  getClient() {
    return this.minioClient
  }

  // 获取桶
  getBucket() {
    return this.configService.get<string>('MINIO_BUCKET')!
  }
}
