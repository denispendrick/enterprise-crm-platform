import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('companies')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  @RequirePermissions('companies:create')
  create(@GetUser('tenantId') tenantId: string, @Body() createCompanyDto: any) {
    return this.companiesService.create(tenantId, createCompanyDto);
  }

  @Get()
  @RequirePermissions('companies:read')
  findAll(@GetUser('tenantId') tenantId: string) {
    return this.companiesService.findAll(tenantId);
  }

  @Get(':id')
  @RequirePermissions('companies:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.companiesService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('companies:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateCompanyDto: any) {
    return this.companiesService.update(tenantId, id, updateCompanyDto);
  }

  @Delete(':id')
  @RequirePermissions('companies:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.companiesService.remove(tenantId, id);
  }
}
