import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('customer')
@UseGuards(JwtAuthGuard)
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  // ---- Customer Projects ----

  @Post('projects')
  createProject(@CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.uploadsService.createProject(userId, dto);
  }

  @Get('projects')
  getProjects(
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.getProjects(userId, roles);
  }

  @Get('projects/:id')
  getProject(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.getProject(id, userId, roles);
  }

  @Patch('projects/:id')
  updateProject(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
    @Body() dto: any,
  ) {
    return this.uploadsService.updateProject(id, userId, roles, dto);
  }

  @Delete('projects/:id')
  deleteProject(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.deleteProject(id, userId, roles);
  }

  // ---- File Uploads ----

  @Post('files')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @CurrentUser('sub') userId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: { category?: string; notes?: string; projectId?: string },
  ) {
    return this.uploadsService.uploadFile(userId, file, dto);
  }

  @Get('files')
  getFiles(
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
    @Query() query: { category?: string; projectId?: string },
  ) {
    return this.uploadsService.getFiles(userId, roles, query);
  }

  @Get('files/:id/download')
  getFileDownloadUrl(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.getFileDownloadUrl(id, userId, roles);
  }

  @Delete('files/:id')
  deleteFile(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.deleteFile(id, userId, roles);
  }

  // ---- Project Comments ----

  @Get('projects/:id/comments')
  getComments(
    @Param('id') projectId: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.getComments(projectId, userId, roles);
  }

  @Post('projects/:id/comments')
  @UseInterceptors(FileInterceptor('file'))
  addComment(
    @Param('id') projectId: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
    @Body('content') content: string,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.uploadsService.addComment(projectId, userId, roles, content, file);
  }

  @Get('comments/:id/file')
  getCommentFile(
    @Param('id') commentId: string,
    @CurrentUser('sub') userId: string,
    @CurrentUser('roles') roles: string[],
  ) {
    return this.uploadsService.getCommentFileUrl(commentId, userId, roles);
  }
}
