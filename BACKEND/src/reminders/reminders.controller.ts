import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { RemindersService } from './reminders.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('reminders')
@UseGuards(JwtAuthGuard)
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Post()
  create(@CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.remindersService.create(userId, dto);
  }

  @Get()
  findAll(@CurrentUser('sub') userId: string, @Query() query: any) {
    return this.remindersService.findAll(userId, query);
  }

  @Patch(':id/read')
  markAsRead(@Param('id') id: string, @CurrentUser('sub') userId: string) {
    return this.remindersService.markAsRead(id, userId);
  }

  @Patch('read-all')
  markAllAsRead(@CurrentUser('sub') userId: string, @Query('mode') mode?: string) {
    return this.remindersService.markAllAsRead(userId, mode);
  }

  @Patch(':id')
  update(@Param('id') id: string, @CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.remindersService.update(id, userId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser('sub') userId: string) {
    return this.remindersService.remove(id, userId);
  }
}
