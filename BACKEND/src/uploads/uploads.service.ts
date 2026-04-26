import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../storage/storage.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class UploadsService {
  constructor(
    private prisma: PrismaService,
    private storage: StorageService,
    private notifications: NotificationsService,
  ) {}

  // Customer Projects
  async createProject(userId: string, data: any) {
    const project = await this.prisma.customerProject.create({
      data: { ...data, userId },
      include: {
        user: { select: { name: true, lName: true } },
        files: true,
        _count: { select: { files: true } },
      },
    });

    // Notify all admins
    await this.notifications.notifyAdmins({
      title: 'New Project Submitted',
      message: `${project.user.name} ${project.user.lName} submitted "${project.title}"${project.serviceType ? ` (${project.serviceType})` : ''}`,
      type: 'PROJECT_CREATED',
      link: `/dashboard/customer-projects/${project.id}`,
    });

    return project;
  }

  async getProjects(userId: string, roles: string[]) {
    const isAdmin = roles.includes('ADMIN');
    const where = isAdmin ? {} : { userId };

    return this.prisma.customerProject.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, lName: true, email: true } },
        _count: { select: { files: true } },
      },
    });
  }

  async getProject(id: string, userId: string, roles: string[]) {
    const isAdmin = roles.includes('ADMIN');
    const where: any = { id };
    if (!isAdmin) where.userId = userId;

    const project = await this.prisma.customerProject.findFirst({
      where,
      include: {
        user: { select: { id: true, name: true, lName: true, email: true } },
        files: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async updateProject(id: string, userId: string, roles: string[], data: any) {
    const existing = await this.getProject(id, userId, roles);
    const isAdmin = roles.includes('ADMIN');

    const updated = await this.prisma.customerProject.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true, lName: true } },
        files: true,
        _count: { select: { files: true } },
      },
    });

    // If admin updated the project, notify the customer
    if (isAdmin) {
      const statusChanged = data.status && data.status !== existing.status;
      const notesChanged = data.adminNotes && data.adminNotes !== (existing as any).adminNotes;

      if (statusChanged || notesChanged) {
        const statusLabels: Record<string, string> = {
          SUBMITTED: 'Submitted',
          IN_REVIEW: 'In Review',
          IN_PROGRESS: 'In Progress',
          COMPLETED: 'Completed',
          ON_HOLD: 'On Hold',
        };

        let title = '';
        let message = '';

        if (statusChanged && data.status === 'COMPLETED') {
          title = 'Project Completed!';
          message = `Your project "${updated.title}" has been completed.${data.adminNotes ? ` Note: ${data.adminNotes}` : ''}`;
        } else if (statusChanged) {
          title = 'Project Status Updated';
          message = `Your project "${updated.title}" is now "${statusLabels[data.status] || data.status}".${data.adminNotes ? ` Note: ${data.adminNotes}` : ''}`;
        } else {
          title = 'New Message on Your Project';
          message = `Precision Ops left a note on "${updated.title}": ${data.adminNotes}`;
        }

        await this.notifications.notifyUser(updated.user.id, {
          title,
          message,
          type: 'PROJECT_UPDATED',
          link: `/dashboard/my-projects/${id}`,
        });
      }
    } else {
      // Customer updated their own project, notify admins
      await this.notifications.notifyAdmins({
        title: 'Project Updated by Customer',
        message: `${updated.user.name} ${updated.user.lName} updated "${updated.title}"`,
        type: 'PROJECT_UPDATED',
        link: `/dashboard/customer-projects/${id}`,
      });
    }

    return updated;
  }

  async deleteProject(id: string, userId: string, roles: string[]) {
    const project = await this.getProject(id, userId, roles);
    // Delete files from S3
    for (const file of (project as any).files || []) {
      await this.storage.delete(file.s3Key).catch(() => {});
    }
    return this.prisma.customerProject.delete({ where: { id } });
  }

  // File Uploads
  async uploadFile(
    userId: string,
    file: Express.Multer.File,
    data: { category?: string; notes?: string; projectId?: string },
  ) {
    const s3Key = await this.storage.upload(
      file.buffer,
      file.originalname,
      file.mimetype,
      `users/${userId}`,
    );

    const createdFile = await this.prisma.customerFile.create({
      data: {
        fileName: file.originalname,
        originalName: file.originalname,
        fileSize: file.size,
        mimeType: file.mimetype,
        s3Key,
        category: (data.category as any) || 'OTHER',
        notes: data.notes,
        userId,
        projectId: data.projectId || null,
      },
      include: { user: { select: { name: true, lName: true } } },
    });

    // Notify admins
    await this.notifications.notifyAdmins({
      title: 'New File Uploaded',
      message: `${createdFile.user.name} ${createdFile.user.lName} uploaded "${file.originalname}"`,
      type: 'FILE_UPLOADED',
      link: data.projectId ? `/dashboard/customer-projects/${data.projectId}` : '/dashboard/customer-projects',
    });

    return createdFile;
  }

  async getFiles(userId: string, roles: string[], query: { category?: string; projectId?: string }) {
    const isAdmin = roles.includes('ADMIN');
    const where: any = isAdmin ? {} : { userId };
    if (query.category) where.category = query.category;
    if (query.projectId) where.projectId = query.projectId;

    return this.prisma.customerFile.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, lName: true, email: true } },
        project: { select: { id: true, title: true } },
      },
    });
  }

  async getFileDownloadUrl(id: string, userId: string, roles: string[]) {
    const isAdmin = roles.includes('ADMIN');
    const where: any = { id };
    if (!isAdmin) where.userId = userId;

    const file = await this.prisma.customerFile.findFirst({ where });
    if (!file) throw new NotFoundException('File not found');

    const url = await this.storage.getSignedUrl(file.s3Key);
    return { url, fileName: file.originalName };
  }

  async deleteFile(id: string, userId: string, roles: string[]) {
    const isAdmin = roles.includes('ADMIN');
    const where: any = { id };
    if (!isAdmin) where.userId = userId;

    const file = await this.prisma.customerFile.findFirst({ where });
    if (!file) throw new NotFoundException('File not found');

    await this.storage.delete(file.s3Key).catch(() => {});
    return this.prisma.customerFile.delete({ where: { id } });
  }

  // ---- Project Comments / Communication ----

  async getComments(projectId: string, userId: string, roles: string[]) {
    // Verify access
    await this.getProject(projectId, userId, roles);

    return this.prisma.projectComment.findMany({
      where: { projectId },
      orderBy: { createdAt: 'asc' },
      include: {
        user: { select: { id: true, name: true, lName: true, roles: true, avatar: true } },
      },
    });
  }

  async addComment(
    projectId: string,
    userId: string,
    roles: string[],
    content: string,
    file?: Express.Multer.File,
  ) {
    const project = await this.getProject(projectId, userId, roles);
    const isAdmin = roles.includes('ADMIN');

    let fileKey: string | undefined;
    let fileName: string | undefined;
    let fileSize: number | undefined;

    if (file) {
      fileKey = await this.storage.upload(file.buffer, file.originalname, file.mimetype, `projects/${projectId}`);
      fileName = file.originalname;
      fileSize = file.size;
    }

    const comment = await this.prisma.projectComment.create({
      data: {
        content,
        projectId,
        userId,
        fileKey,
        fileName,
        fileSize,
      },
      include: {
        user: { select: { id: true, name: true, lName: true, roles: true, avatar: true } },
      },
    });

    // Notify the other party
    const senderName = `${comment.user.name} ${comment.user.lName}`;
    if (isAdmin) {
      // Admin commented → notify customer
      await this.notifications.notifyUser((project as any).user.id, {
        title: file ? 'New File from Precision Ops' : 'New Message from Precision Ops',
        message: `${senderName}: ${content.substring(0, 100)}`,
        type: 'PROJECT_UPDATED',
        link: `/dashboard/my-projects/${projectId}`,
      });
    } else {
      // Customer commented → notify admins
      await this.notifications.notifyAdmins({
        title: file ? 'Customer Sent a File' : 'Customer Sent a Message',
        message: `${senderName} on "${(project as any).title}": ${content.substring(0, 100)}`,
        type: 'PROJECT_UPDATED',
        link: `/dashboard/customer-projects/${projectId}`,
      });
    }

    return comment;
  }

  async getCommentFileUrl(commentId: string, userId: string, roles: string[]) {
    const comment = await this.prisma.projectComment.findUnique({
      where: { id: commentId },
      include: { project: true },
    });
    if (!comment || !comment.fileKey) throw new NotFoundException('File not found');

    // Verify access
    const isAdmin = roles.includes('ADMIN');
    if (!isAdmin && comment.project.userId !== userId) {
      throw new NotFoundException('File not found');
    }

    const url = await this.storage.getSignedUrl(comment.fileKey);
    return { url, fileName: comment.fileName };
  }
}
