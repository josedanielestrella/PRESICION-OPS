import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.client.create({
      data: { ...data, userId },
      include: { _count: { select: { tasks: true, projects: true } } },
    });
  }

  async findAll(userId: string, search?: string) {
    const where: any = { userId };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.client.findMany({
      where,
      orderBy: { name: 'asc' },
      include: { _count: { select: { tasks: true, projects: true } } },
    });
  }

  async findOne(id: string, userId: string) {
    const client = await this.prisma.client.findFirst({
      where: { id, userId },
      include: {
        tasks: { orderBy: { createdAt: 'desc' }, take: 10 },
        projects: { orderBy: { updatedAt: 'desc' } },
        notesList: { orderBy: { updatedAt: 'desc' }, take: 5 },
      },
    });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async update(id: string, userId: string, data: any) {
    await this.findOne(id, userId);
    return this.prisma.client.update({
      where: { id },
      data,
      include: { _count: { select: { tasks: true, projects: true } } },
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.prisma.client.delete({ where: { id } });
  }
}
