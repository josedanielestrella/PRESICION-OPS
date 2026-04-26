import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class TeamService {
  constructor(private prisma: PrismaService) {}

  async getMembers() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        lName: true,
        email: true,
        roles: true,
        isActive: true,
        emailVerified: true,
        avatar: true,
        createdAt: true,
        subscriptionStatus: true,
      },
    });
  }

  async addMember(data: {
    name: string;
    lName: string;
    email: string;
    password: string;
    roles: string[];
  }) {
    const existing = await this.prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });
    if (existing) throw new ConflictException('Email already registered');

    const hashedPassword = await bcrypt.hash(data.password, 12);

    return this.prisma.user.create({
      data: {
        name: data.name,
        lName: data.lName,
        email: data.email.toLowerCase(),
        password: hashedPassword,
        roles: data.roles as any,
        isActive: true,
        emailVerified: true,
        settings: { create: {} },
      },
      select: {
        id: true,
        name: true,
        lName: true,
        email: true,
        roles: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  async updateMember(
    id: string,
    data: { name?: string; lName?: string; roles?: string[]; isActive?: boolean },
  ) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    return this.prisma.user.update({
      where: { id },
      data: data as any,
      select: {
        id: true,
        name: true,
        lName: true,
        email: true,
        roles: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  async removeMember(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.prisma.user.delete({ where: { id } });
  }

  async resetPassword(id: string, newPassword: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    const hashed = await bcrypt.hash(newPassword, 12);
    await this.prisma.user.update({
      where: { id },
      data: { password: hashed },
    });
    return { message: 'Password reset successfully' };
  }
}
