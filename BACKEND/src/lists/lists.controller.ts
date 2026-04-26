import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ListsService } from './lists.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('lists')
@UseGuards(JwtAuthGuard)
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Post()
  create(@CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.listsService.create(userId, dto);
  }

  @Get()
  findAll(@CurrentUser('sub') userId: string, @Query('mode') mode?: string) {
    return this.listsService.findAll(userId, mode);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser('sub') userId: string) {
    return this.listsService.findOne(id, userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.listsService.update(id, userId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser('sub') userId: string) {
    return this.listsService.remove(id, userId);
  }

  // List Items
  @Post(':id/items')
  addItem(@Param('id') listId: string, @CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.listsService.addItem(listId, userId, dto);
  }

  @Patch('items/:itemId')
  updateItem(@Param('itemId') itemId: string, @CurrentUser('sub') userId: string, @Body() dto: any) {
    return this.listsService.updateItem(itemId, userId, dto);
  }

  @Delete('items/:itemId')
  removeItem(@Param('itemId') itemId: string, @CurrentUser('sub') userId: string) {
    return this.listsService.removeItem(itemId, userId);
  }
}
