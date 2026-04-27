import { Body, Controller, Get, Module, Post } from "@nestjs/common";
import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

type Message = { conversationId: string; senderId: number; content: string; createdAt: string };
const messages: Message[] = [];

@WebSocketGateway({ cors: { origin: "*" } })
class ChatGateway {
  @WebSocketServer()
  server!: Server;

  publishMessage(message: Message) {
    this.server.emit(`conversation:${message.conversationId}`, message);
  }
}

@Controller("chat")
class ChatController {
  constructor(private readonly gateway: ChatGateway) {}

  @Post("messages")
  sendMessage(@Body() payload: Omit<Message, "createdAt">) {
    const message: Message = { ...payload, createdAt: new Date().toISOString() };
    messages.push(message);
    this.gateway.publishMessage(message);
    return message;
  }

  @Get("messages")
  listMessages() {
    return messages;
  }
}

@Module({
  controllers: [ChatController],
  providers: [ChatGateway]
})
export class ChatModule {}
