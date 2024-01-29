import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { WorkflowsService } from './workflows.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('workflows')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class WorkflowsController {
  constructor(private readonly workflowsService: WorkflowsService) {}

  @Post()
  @RequirePermissions('workflows:create')
  create(@GetUser('tenantId') tenantId: string, @GetUser('userId') userId: string, @Body() createWorkflowDto: any) {
    return this.workflowsService.create(tenantId, userId, createWorkflowDto);
  }

  @Get()
  @RequirePermissions('workflows:read')
  findAll(@GetUser('tenantId') tenantId: string, @Query('isActive') isActive?: string) {
    const active = isActive === 'true' ? true : isActive === 'false' ? false : undefined;
    return this.workflowsService.findAll(tenantId, active);
  }

  @Get(':id')
  @RequirePermissions('workflows:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.workflowsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('workflows:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateWorkflowDto: any) {
    return this.workflowsService.update(tenantId, id, updateWorkflowDto);
  }

  @Delete(':id')
  @RequirePermissions('workflows:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.workflowsService.remove(tenantId, id);
  }
}
