import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: { ...dto, userId, dueDate: dto.dueDate ? new Date(dto.dueDate) : null } as any,
      include: { client: { select: { name: true } }, project: { select: { name: true } } },
    });
  }

  async findAll(userId: string, query: {
    mode?: string; status?: string; priority?: string;
    category?: string; projectId?: string; clientId?: string;
    search?: string; page?: number; limit?: number;
  }) {
    const where: any = { userId };
    if (query.mode) where.mode = query.mode;
    if (query.status) where.status = query.status;
    if (query.priority) where.priority = query.priority;
    if (query.category) where.category = query.category;
    if (query.projectId) where.projectId = query.projectId;
    if (query.clientId) where.clientId = query.clientId;
    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const page = query.page || 1;
    const limit = query.limit || 50;

    const [tasks, total] = await Promise.all([
      this.prisma.task.findMany({
        where,
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          client: { select: { id: true, name: true } },
          project: { select: { id: true, name: true } },
        },
      }),
      this.prisma.task.count({ where }),
    ]);

    return { tasks, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string, userId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, userId },
      include: {
        client: { select: { id: true, name: true } },
        project: { select: { id: true, name: true } },
        reminders: true,
      },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: string, userId: string, dto: UpdateTaskDto) {
    await this.findOne(id, userId);
    const data: any = { ...dto };
    if (dto.dueDate) data.dueDate = new Date(dto.dueDate);
    if (dto.status === 'DONE') data.completedAt = new Date();
    return this.prisma.task.update({
      where: { id },
      data,
      include: {
        client: { select: { id: true, name: true } },
        project: { select: { id: true, name: true } },
      },
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.prisma.task.delete({ where: { id } });
  }

  async reorder(userId: string, tasks: { id: string; order: number }[]) {
    const updates = tasks.map((t) =>
      this.prisma.task.updateMany({
        where: { id: t.id, userId },
        data: { order: t.order },
      }),
    );
    await this.prisma.$transaction(updates);
    return { message: 'Tasks reordered' };
  }
}
