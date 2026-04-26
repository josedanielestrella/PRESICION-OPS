import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ListsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.list.create({
      data: { ...data, userId },
      include: { items: true, _count: { select: { items: true } } },
    });
  }

  async findAll(userId: string, mode?: string) {
    const where: any = { userId };
    if (mode) where.mode = mode;

    return this.prisma.list.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: {
        items: { orderBy: { order: 'asc' } },
        _count: { select: { items: true } },
      },
    });
  }

  async findOne(id: string, userId: string) {
    const list = await this.prisma.list.findFirst({
      where: { id, userId },
      include: { items: { orderBy: { order: 'asc' } } },
    });
    if (!list) throw new NotFoundException('List not found');
    return list;
  }

  async update(id: string, userId: string, data: any) {
    await this.findOne(id, userId);
    return this.prisma.list.update({
      where: { id },
      data,
      include: { items: { orderBy: { order: 'asc' } } },
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    return this.prisma.list.delete({ where: { id } });
  }

  // List Items
  async addItem(listId: string, userId: string, data: { content: string; order?: number }) {
    await this.findOne(listId, userId);
    return this.prisma.listItem.create({ data: { ...data, listId } });
  }

  async updateItem(itemId: string, userId: string, data: { content?: string; isChecked?: boolean; order?: number }) {
    const item = await this.prisma.listItem.findUnique({
      where: { id: itemId },
      include: { list: true },
    });
    if (!item || item.list.userId !== userId) throw new NotFoundException('Item not found');
    return this.prisma.listItem.update({ where: { id: itemId }, data });
  }

  async removeItem(itemId: string, userId: string) {
    const item = await this.prisma.listItem.findUnique({
      where: { id: itemId },
      include: { list: true },
    });
    if (!item || item.list.userId !== userId) throw new NotFoundException('Item not found');
    return this.prisma.listItem.delete({ where: { id: itemId } });
  }
}
