import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { Config } from '@en/config';
import { AiModule } from './ai.module';
import { InterceptorInterceptor } from '@libs/shared/interceptor/interceptor';
import { InterceptorExceptionFilter } from '@libs/shared/interceptor/exceptionFilter';

async function bootstrap() {
  const app = await NestFactory.create(AiModule);
  app.useGlobalInterceptors(new InterceptorInterceptor());
  app.useGlobalFilters(new InterceptorExceptionFilter());
  app.setGlobalPrefix('ai'); // 全局前缀
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' }); // 版本控制
  await app.listen(Config.ports.ai);
}
bootstrap();
