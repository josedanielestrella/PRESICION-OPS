import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RemindersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.reminder.create({
      data: { ...data, userId, remindAt: new Date(data.remindAt) },
      include: { task: { select: { id: true, title: true } } },
    });
  }

  async findAll(userId: string, query: { mode?: string; unreadOnly?: string }) {
    const where: any = { userId };
    if (query.mode) where.mode = query.mode;
    if (query.unreadOnly === 'true') where.isRead = false;

    return this.prisma.reminder.findMany({
      where,
      orderBy: { remindAt: 'asc' },
      include: { task: { select: { id: true, title: true } } },
    });
  }

  async markAsRead(id: string, userId: string) {
    const reminder = await this.prisma.reminder.findFirst({ where: { id, userId } });
    if (!reminder) throw new NotFoundException('Reminder not found');
    return this.prisma.reminder.update({ where: { id }, data: { isRead: true } });
  }

  async markAllAsRead(userId: string, mode?: string) {
    const where: any = { userId, isRead: false };
    if (mode) where.mode = mode;
    await this.prisma.reminder.updateMany({ where, data: { isRead: true } });
    return { message: 'All reminders marked as read' };
  }

  async update(id: string, userId: string, data: any) {
    const reminder = await this.prisma.reminder.findFirst({ where: { id, userId } });
    if (!reminder) throw new NotFoundException('Reminder not found');
    if (data.remindAt) data.remindAt = new Date(data.remindAt);
    return this.prisma.reminder.update({ where: { id }, data });
  }

  async remove(id: string, userId: string) {
    const reminder = await this.prisma.reminder.findFirst({ where: { id, userId } });
    if (!reminder) throw new NotFoundException('Reminder not found');
    return this.prisma.reminder.delete({ where: { id } });
  }
}
