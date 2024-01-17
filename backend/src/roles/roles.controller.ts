import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @RequirePermissions('roles:create')
  create(@GetUser('tenantId') tenantId: string, @Body() createRoleDto: any) {
    return this.rolesService.create(tenantId, createRoleDto);
  }

  @Get()
  @RequirePermissions('roles:read')
  findAll(@GetUser('tenantId') tenantId: string) {
    return this.rolesService.findAll(tenantId);
  }

  @Get(':id')
  @RequirePermissions('roles:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.rolesService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('roles:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateRoleDto: any) {
    return this.rolesService.update(tenantId, id, updateRoleDto);
  }

  @Delete(':id')
  @RequirePermissions('roles:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.rolesService.remove(tenantId, id);
  }
}
