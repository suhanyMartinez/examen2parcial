import { Injectable, NotFoundException } from '@nestjs/common';

// In-memory notifications for design/demo only
@Injectable()
export class NotificationsService {
  private notifications: any[] = [];

  create(userId: number, message: string) {
    const n = { id: Date.now(), userId, message, read: false, createdAt: new Date() };
    this.notifications.unshift(n);
    return n;
  }

  findMine(userId: number) {
    return this.notifications.filter((n) => n.userId === userId);
  }

  async markRead(id: number, userId: number) {
    const idx = this.notifications.findIndex((n) => n.id === id && n.userId === userId);
    if (idx === -1) throw new NotFoundException('Notificación no encontrada');
    this.notifications[idx].read = true;
    return this.notifications[idx];
  }
}
