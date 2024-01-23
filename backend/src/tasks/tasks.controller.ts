import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('tasks')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @RequirePermissions('tasks:create')
  create(@GetUser('tenantId') tenantId: string, @GetUser('userId') userId: string, @Body() createTaskDto: any) {
    return this.tasksService.create(tenantId, userId, createTaskDto);
  }

  @Get()
  @RequirePermissions('tasks:read')
  findAll(
    @GetUser('tenantId') tenantId: string,
    @Query('status') status?: string,
    @Query('assignedToId') assignedToId?: string,
  ) {
    return this.tasksService.findAll(tenantId, status, assignedToId);
  }

  @Get(':id')
  @RequirePermissions('tasks:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.tasksService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('tasks:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateTaskDto: any) {
    return this.tasksService.update(tenantId, id, updateTaskDto);
  }

  @Delete(':id')
  @RequirePermissions('tasks:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.tasksService.remove(tenantId, id);
  }
}
