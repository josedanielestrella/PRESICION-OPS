import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async get(userId: string) {
    let settings = await this.prisma.userSettings.findUnique({ where: { userId } });
    if (!settings) {
      settings = await this.prisma.userSettings.create({ data: { userId } });
    }
    return settings;
  }

  async update(userId: string, data: {
    darkMode?: boolean;
    notifications?: boolean;
    emailAlerts?: boolean;
    timezone?: string;
    dateFormat?: string;
    weekStartsOn?: number;
  }) {
    const existing = await this.prisma.userSettings.findUnique({ where: { userId } });
    if (!existing) {
      return this.prisma.userSettings.create({ data: { userId, ...data } });
    }
    return this.prisma.userSettings.update({ where: { userId }, data });
  }
}
