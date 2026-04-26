import { Controller, Get, Patch, Body, UseGuards, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AppMode } from '@prisma/client';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getMe(@CurrentUser('sub') userId: string) {
    return this.usersService.findById(userId);
  }

  @Patch('profile')
  updateProfile(
    @CurrentUser('sub') userId: string,
    @Body() data: { name?: string; lName?: string; avatar?: string },
  ) {
    return this.usersService.updateProfile(userId, data);
  }

  @Patch('mode')
  setMode(
    @CurrentUser('sub') userId: string,
    @Body('mode') mode: AppMode,
  ) {
    return this.usersService.setPreferredMode(userId, mode);
  }

  @Get('dashboard')
  getDashboard(
    @CurrentUser('sub') userId: string,
    @Query('mode') mode: AppMode = 'BUSINESS' as AppMode,
  ) {
    return this.usersService.getDashboardStats(userId, mode);
  }
}
