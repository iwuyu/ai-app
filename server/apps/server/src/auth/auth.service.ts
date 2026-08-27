import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { TokenPayload, Token, RefreshTokenPayload } from '@en/common/user';



@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  // 生成Token
  generateToken(payload: TokenPayload): Token {
    // sign 是创建token的方法
    // payload 是token的载荷，包含用户信息等; 可以自定义信息 如：{ userId, name, email }
    return {
      accessToken: this.jwtService.sign<RefreshTokenPayload>({ ...payload, tokenType: 'access' }), // 访问token
      refreshToken: this.jwtService.sign<RefreshTokenPayload>({ ...payload, tokenType: 'refresh' }, { expiresIn: '7d' }), // 刷新token
    };
  }
}
