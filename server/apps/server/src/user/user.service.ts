import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService, ResponseService } from '@libs/shared'
import { MinioService } from '@libs/shared/minio/minio.service';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import type { UserLogin, UserRegister, Token, RefreshTokenPayload, UserUpdate, TokenPayload } from '@en/common/user';
import type { Prisma } from '@libs/shared/generated/prisma/client';
import { AuthService } from '../auth/auth.service';
import { userSelect, updateUserSelect } from './user.select';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly responseService: ResponseService,
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
    private readonly minioService: MinioService,
    private readonly configService: ConfigService,
  ) {}

  // 登录
  async login(loginDto: UserLogin) {
    // 1. 登录时，需要检查手机号是否已存在，findUnique返回用户对象，如果不存在则返回null
    const user = await this.prisma.user.findUnique({
      where: {
        phone: loginDto.phone, // 查询手机号
      },
    });

    if (!user) {
      return this.responseService.error(null, '手机号不存在');
    }

    // 2. 登录时，需要检查密码是否正确
    if (user.password !== loginDto.password) {
      return this.responseService.error(null, '密码错误');
    }

    // 3. 查询用户信息，更新最后登录时间
    const updateUser = await this.prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLoginAt: new Date(),
      },
      select: userSelect,
    });

    // 4. 生成Token
    const token = this.authService.generateToken({
      userId: updateUser.id,
      name: updateUser.name,
      email: updateUser.email,
    });

    return this.responseService.success({ ...updateUser, token });
  }

  // 注册
  async register(createUserDto: UserRegister) {
    // name phone password email
    const data: Prisma.UserCreateInput = {
      name: createUserDto.name,
      phone: createUserDto.phone,
      password: createUserDto.password,
      lastLoginAt: new Date(),
    };

    // 1. 注册时，需要检查手机号是否已存在，findUnique返回用户对象，如果不存在则返回null
    const phoneExist = await this.prisma.user.findUnique({
      where: {
        phone: createUserDto.phone, // 查询手机号
      },
    });

    if (phoneExist) {
      return this.responseService.error(null, '手机号已存在');
    }

    // 2. 注册时，需要检查邮箱是否已存在
    if (createUserDto.email) {
      const emailExist = await this.prisma.user.findUnique({
        where: {
          email: createUserDto.email,
        },
      });

      if (emailExist) {
        return this.responseService.error(null, '邮箱已存在');
      }

      data.email = createUserDto.email;
    }

    // 3. 创建用户 并返回用户对象并排除密码字段
    const user = await this.prisma.user.create({
      data,
      select: userSelect,
    });

    // 4. 生成Token
    const token = this.authService.generateToken({
      userId: user.id,
      name: user.name,
      email: user.email,
    });

    return this.responseService.success({ ...user, token });
  }

  // 刷新Token
  async refreshToken(refreshTokenDto: Omit<Token, 'accessToken'>) {
    // 1. 验证刷新refreshToken是否有效 verify检查token是否有效，并返回解码后的数据；sign是生成token的方法
    try {
      const decoded = this.jwtService.verify<RefreshTokenPayload>(refreshTokenDto.refreshToken);
      // 2. 校验token是否是刷新token
      if (decoded.tokenType !== 'refresh') {
        return this.responseService.error(null, '刷新token无效');
      }
      // 3. 校验userId是否存在， 如果不存在则说明用户是伪造的
      const user = await this.prisma.user.findUnique({
        where: {
          id: decoded.userId,
        },
      });
      if (!user) {
        return this.responseService.error(null, '用户不存在');
      }
      // 4. 生成新的Token
      const token = this.authService.generateToken({
        userId: user.id,
        name: user.name,
        email: user.email,
      });
      return this.responseService.success(token);
    } catch (error) {
      return this.responseService.error(null, '刷新token无效');
    }

  }

  // 上传头像
  async uploadAvatar(file: Express.Multer.File) {
    if (!file) {
      return this.responseService.error(null, '文件不存在');
    }

    if (file.size > 1024 * 1024 * 5) {
      return this.responseService.error(null, '文件大小不能超过5MB');
    }

    // 获取Minio客户端
    const minioClient = this.minioService.getClient();

    // 获取bucket桶名
    const bucketName = this.minioService.getBucket();

    // 上传文件到Minio
    const fileName = `${Date.now()}-${file.originalname}`;
    await minioClient.putObject(bucketName, fileName, file.buffer, file.size, {
      contentType: file.mimetype,
    });
    // 返回文件url
    const isSSL = !!Number(this.configService.get('MINIO_USE_SSL')); // 是否启用SSL
    const baseUrl = isSSL ? 'https' : 'http';
    const port = this.configService.get('MINIO_PORT'); // 端口号
    const endPoint = this.configService.get('MINIO_ENDPOINT'); // 地址
    const databaseUrl = `/${bucketName}/${fileName}`; // 文件路径
    const previewUrl = `${baseUrl}://${endPoint}:${port}${databaseUrl}`;
    return this.responseService.success({
      previewUrl,
      databaseUrl
    });
  }

  // 更新用户信息
  async updateUser(updateUserDto: UserUpdate, user: Request['user']) {
    const updateUser = await this.prisma.user.update({
      where: {
        id: user.userId,
      },
      data: updateUserDto,
      select: updateUserSelect,
    });
    return this.responseService.success(updateUser);
  }
}
