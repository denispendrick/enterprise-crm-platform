import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { DealsService } from './deals.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('deals')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class DealsController {
  constructor(private readonly dealsService: DealsService) {}

  @Post()
  @RequirePermissions('deals:create')
  create(@GetUser('tenantId') tenantId: string, @Body() createDealDto: any) {
    return this.dealsService.create(tenantId, createDealDto);
  }

  @Get()
  @RequirePermissions('deals:read')
  findAll(
    @GetUser('tenantId') tenantId: string,
    @Query('stage') stage?: string,
    @Query('assignedToId') assignedToId?: string,
  ) {
    return this.dealsService.findAll(tenantId, stage, assignedToId);
  }

  @Get('stats/pipeline')
  @RequirePermissions('deals:read')
  getPipelineStats(@GetUser('tenantId') tenantId: string) {
    return this.dealsService.getPipelineStats(tenantId);
  }

  @Get(':id')
  @RequirePermissions('deals:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.dealsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('deals:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateDealDto: any) {
    return this.dealsService.update(tenantId, id, updateDealDto);
  }

  @Delete(':id')
  @RequirePermissions('deals:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.dealsService.remove(tenantId, id);
  }
}
