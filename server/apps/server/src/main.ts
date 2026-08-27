import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { Config } from '@en/config';
import { AppModule } from './app.module';
import { InterceptorInterceptor } from '@libs/shared/interceptor/interceptor';
import { InterceptorExceptionFilter } from '@libs/shared/interceptor/exceptionFilter';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new InterceptorInterceptor());
  app.useGlobalFilters(new InterceptorExceptionFilter());
  app.setGlobalPrefix('api'); // 全局路由前缀
  app.enableVersioning({ // 开启版本控制
    type: VersioningType.URI,
    defaultVersion: '1',
  });
  await app.listen(Config.ports.server);
}
bootstrap();
