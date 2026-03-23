import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class DataGateway {
  @WebSocketServer()
  server: Server;

  sendToClients(payload: any) {
    this.server.emit('heart_data', payload);
  }
}
