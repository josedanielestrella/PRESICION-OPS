import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('settings')
@UseGuards(JwtAuthGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  get(@CurrentUser('sub') userId: string) {
    return this.settingsService.get(userId);
  }

  @Patch()
  update(@CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.settingsService.update(userId, dto);
  }
}
