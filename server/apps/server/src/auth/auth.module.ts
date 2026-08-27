import { Module } from '@nestjs/common';
import { SharedModule } from '@libs/shared';
import { AuthService } from './auth.service';

@Module({
  imports: [SharedModule], // 引入共享模块，用于使用jwtService
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
