import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class SocketGateway {
  @WebSocketServer()
  server: Server;

  // 生命周期方法 链接成功后自动进入这个钩子会传入当前链接的client
  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId; // 从链接参数中获取userId
    if (userId) {
      client.join(`user_${userId}`); // 加入房间
    }
  }

  // 支付成功后触发事件
  emitPaymentSuccess(userId: string) {
    this.server.to(`user_${userId}`).emit('paymentSuccess', userId); // 发送支付成功事件到用户房间
  }
}
