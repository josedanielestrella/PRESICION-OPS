import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async getForUser(userId: string, unreadOnly = false) {
    const where: any = { userId };
    if (unreadOnly) where.isRead = false;

    return this.prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getUnreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, isRead: false },
    });
    return { count };
  }

  async markAsRead(id: string, userId: string) {
    return this.prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }

  async markAllAsRead(userId: string) {
    await this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
    return { message: 'All notifications marked as read' };
  }

  async delete(id: string, userId: string) {
    return this.prisma.notification.deleteMany({
      where: { id, userId },
    });
  }

  // Called internally to create notifications for all admins
  async notifyAdmins(data: {
    title: string;
    message?: string;
    type: string;
    link?: string;
  }) {
    const admins = await this.prisma.user.findMany({
      where: { roles: { has: 'ADMIN' as any } },
      select: { id: true },
    });

    if (admins.length === 0) return;

    await this.prisma.notification.createMany({
      data: admins.map((admin) => ({
        title: data.title,
        message: data.message,
        type: data.type as any,
        link: data.link,
        userId: admin.id,
      })),
    });
  }

  // Called internally to notify a specific user
  async notifyUser(
    userId: string,
    data: { title: string; message?: string; type: string; link?: string },
  ) {
    await this.prisma.notification.create({
      data: {
        title: data.title,
        message: data.message,
        type: data.type as any,
        link: data.link,
        userId,
      },
    });
  }
}
