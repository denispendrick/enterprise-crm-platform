import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { CustomFieldsService } from './custom-fields.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('custom-fields')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CustomFieldsController {
  constructor(private readonly customFieldsService: CustomFieldsService) {}

  @Post()
  @RequirePermissions('settings:update')
  create(@GetUser('tenantId') tenantId: string, @Body() createCustomFieldDto: any) {
    return this.customFieldsService.create(tenantId, createCustomFieldDto);
  }

  @Get()
  @RequirePermissions('settings:read')
  findAll(@GetUser('tenantId') tenantId: string, @Query('entityType') entityType?: string) {
    return this.customFieldsService.findAll(tenantId, entityType);
  }

  @Patch(':id')
  @RequirePermissions('settings:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateCustomFieldDto: any) {
    return this.customFieldsService.update(tenantId, id, updateCustomFieldDto);
  }

  @Delete(':id')
  @RequirePermissions('settings:update')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.customFieldsService.remove(tenantId, id);
  }
}
