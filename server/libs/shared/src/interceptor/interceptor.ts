import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { Request } from 'express';

const transformBigInt = (data: any) => {
  // 处理 bigint 类型
  if (typeof data === 'bigint') {
    return data.toString();
  }
  // 递归处理数组
  if (Array.isArray(data)) {
    return data.map(transformBigInt);
  }
  // 递归处理对象
  if (typeof data === 'object' && data !== null) {
    if (data instanceof Date) {
      return data;
    }
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, transformBigInt(value)]),
    );
  }
  // 其他类型直接返回
  return data;
}

@Injectable()
export class InterceptorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    return next.handle().pipe(map((data) => {
      return {
        success: true,
        path: request.url,
        code: data?.code || 200,
        message: data?.message || '请求成功',
        timestamp: new Date().toISOString(),
        data: transformBigInt(data?.data) ?? null
      }
    }));
  }
}
