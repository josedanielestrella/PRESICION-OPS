import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TeamService } from './team.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('team')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Get()
  getMembers() {
    return this.teamService.getMembers();
  }

  @Post()
  addMember(
    @Body()
    dto: {
      name: string;
      lName: string;
      email: string;
      password: string;
      roles: string[];
    },
  ) {
    return this.teamService.addMember(dto);
  }

  @Patch(':id')
  updateMember(
    @Param('id') id: string,
    @Body() dto: { name?: string; lName?: string; roles?: string[]; isActive?: boolean },
  ) {
    return this.teamService.updateMember(id, dto);
  }

  @Delete(':id')
  removeMember(@Param('id') id: string) {
    return this.teamService.removeMember(id);
  }

  @Post(':id/reset-password')
  resetPassword(@Param('id') id: string, @Body('password') password: string) {
    return this.teamService.resetPassword(id, password);
  }
}
