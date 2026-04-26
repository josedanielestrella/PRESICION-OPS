import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.project.create({
      data: {
        ...data,
        userId,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      },
      include: { client: { select: { id: true, name: true } }, _count: { select: { tasks: true } } },
    });
  }

  async findAll(userId: string, query: { status?: string; clientId?: string; search?: string }) {
    const where: any = { userId };
    if (query.status) where.status = query.status;
    if (query.clientId) where.clientId = query.clientId;
    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.project.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: {
        client: { select: { id: true, name: true } },
        _count: { select: { tasks: true, notes: true } },
      },
    });
  }

  async findOne(id: string, userId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, userId },
      include: {
        client: true,
        tasks: { orderBy: { order: 'asc' }, include: { client: { select: { name: true } } } },
        notes: { orderBy: { updatedAt: 'desc' } },
      },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(id: string, userId: string, data: any) {
    await this.findOne(id, userId);
    if (data.dueDate) data.dueDate = new Date(data.dueDate);
    return this.prisma.project.update({
      where: { id },
      data,
      include: { client: { select: { id: true, name: true } }, _count: { select: { tasks: true } } },
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.prisma.project.delete({ where: { id } });
  }
}
