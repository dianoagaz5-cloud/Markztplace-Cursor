import { Body, Controller, Get, Module, Post } from "@nestjs/common";

type Notification = {
  id: number;
  userId: number;
  title: string;
  content: string;
  read: boolean;
  createdAt: string;
};

const notifications: Notification[] = [];

@Controller("notifications")
class NotificationsController {
  @Post()
  create(@Body() payload: Omit<Notification, "id" | "read" | "createdAt">) {
    const notification: Notification = {
      id: notifications.length + 1,
      read: false,
      createdAt: new Date().toISOString(),
      ...payload
    };
    notifications.push(notification);
    return notification;
  }

  @Get()
  list() {
    return notifications;
  }
}

@Module({
  controllers: [NotificationsController]
})
export class NotificationsModule {}
