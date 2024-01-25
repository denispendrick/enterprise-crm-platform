import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { DashboardsService } from './dashboards.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('dashboards')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class DashboardsController {
  constructor(private readonly dashboardsService: DashboardsService) {}

  @Get('stats')
  @RequirePermissions('dashboards:read')
  getStats(@GetUser('tenantId') tenantId: string) {
    return this.dashboardsService.getStats(tenantId);
  }

  @Post()
  @RequirePermissions('dashboards:create')
  create(@GetUser('tenantId') tenantId: string, @Body() createDashboardDto: any) {
    return this.dashboardsService.create(tenantId, createDashboardDto);
  }

  @Get()
  @RequirePermissions('dashboards:read')
  findAll(@GetUser('tenantId') tenantId: string) {
    return this.dashboardsService.findAll(tenantId);
  }

  @Get(':id')
  @RequirePermissions('dashboards:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.dashboardsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('dashboards:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateDashboardDto: any) {
    return this.dashboardsService.update(tenantId, id, updateDashboardDto);
  }

  @Delete(':id')
  @RequirePermissions('dashboards:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.dashboardsService.remove(tenantId, id);
  }
}
