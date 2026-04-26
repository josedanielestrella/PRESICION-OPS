import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AppMode } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { settings: true },
    });
    if (!user) throw new NotFoundException('User not found');
    const { password, verificationToken, resetToken, resetTokenExpiry, ...safe } = user;
    return safe;
  }

  async updateProfile(id: string, data: { name?: string; lName?: string; avatar?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true, name: true, lName: true, email: true, avatar: true,
        roles: true, preferredMode: true, subscriptionStatus: true,
      },
    });
  }

  async setPreferredMode(id: string, mode: AppMode) {
    return this.prisma.user.update({
      where: { id },
      data: { preferredMode: mode },
      select: { id: true, preferredMode: true },
    });
  }

  async getDashboardStats(userId: string, mode: AppMode) {
    const [totalTasks, overdueTasks, completedTasks, upcomingReminders] = await Promise.all([
      this.prisma.task.count({ where: { userId, mode, status: { not: 'ARCHIVED' } } }),
      this.prisma.task.count({
        where: { userId, mode, status: { in: ['TODO', 'IN_PROGRESS'] }, dueDate: { lt: new Date() } },
      }),
      this.prisma.task.count({ where: { userId, mode, status: 'DONE' } }),
      this.prisma.reminder.count({
        where: { userId, mode, isRead: false, remindAt: { gte: new Date() } },
      }),
    ]);

    const recentTasks = await this.prisma.task.findMany({
      where: { userId, mode, status: { not: 'ARCHIVED' } },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      include: { client: { select: { name: true } }, project: { select: { name: true } } },
    });

    const todayEvents = await this.prisma.calendarEvent.findMany({
      where: {
        userId,
        mode,
        startDate: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      },
      orderBy: { startDate: 'asc' },
    });

    return {
      stats: { totalTasks, overdueTasks, completedTasks, upcomingReminders },
      recentTasks,
      todayEvents,
    };
  }
}
