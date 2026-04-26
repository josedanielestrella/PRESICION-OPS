import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CalendarService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.calendarEvent.create({
      data: {
        ...data,
        userId,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
      },
    });
  }

  async findAll(userId: string, query: { mode?: string; start?: string; end?: string; eventType?: string }) {
    const where: any = { userId };
    if (query.mode) where.mode = query.mode;
    if (query.eventType) where.eventType = query.eventType;
    if (query.start || query.end) {
      where.startDate = {};
      if (query.start) where.startDate.gte = new Date(query.start);
      if (query.end) where.startDate.lte = new Date(query.end);
    }

    return this.prisma.calendarEvent.findMany({
      where,
      orderBy: { startDate: 'asc' },
    });
  }

  async findOne(id: string, userId: string) {
    const event = await this.prisma.calendarEvent.findFirst({ where: { id, userId } });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async update(id: string, userId: string, data: any) {
    await this.findOne(id, userId);
    if (data.startDate) data.startDate = new Date(data.startDate);
    if (data.endDate) data.endDate = new Date(data.endDate);
    return this.prisma.calendarEvent.update({ where: { id }, data });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.prisma.calendarEvent.delete({ where: { id } });
  }
}
