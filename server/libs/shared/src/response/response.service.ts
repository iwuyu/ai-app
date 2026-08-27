import { Injectable } from '@nestjs/common';
const Business = {
  SUCCESS: {
    code: 200,
    message: 'success',
  },
  ERROR: {
    code: 500,
    message: 'error',
  },
}
@Injectable()
export class ResponseService {
  success(data: any) {
    return {
      data,
      message: Business.SUCCESS.message,
      code: Business.SUCCESS.code,
    }
  }
  error(data: any = null, message: string, code: number = Business.ERROR.code) {
    return {
      data,
      code,
      message: message || Business.ERROR.message,
    }
  }
}
