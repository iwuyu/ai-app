import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import type { RefreshTokenPayload } from '@en/common/user';


// 认证守卫 用于保护路由 只有登录用户才能访问
// web -> axios -> 请求 -> guard(通过之后) -> controller(处理请求) -> service(处理业务逻辑) -> xxxx -> response(返回响应)
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // 1. 读取request
    const request = context.switchToHttp().getRequest();

    // 2. 读取请求头
    const headers = request.headers;
    if (!headers.authorization) {
      throw new UnauthorizedException('未登录'); // 401
    }

    // 3. 验证Token
    const token = headers.authorization.split(' ')[1];
    try {
      const decoded = this.jwtService.verify<RefreshTokenPayload>(token);
      if (decoded.tokenType !== 'access') {
        throw new UnauthorizedException('Token无效'); // 401
      }
      request.user = decoded; // 将解码后的用户信息存储到自定属性里
      return true;
    } catch (error) {
      throw new UnauthorizedException('Token无效'); // 401
    }
  }
}
