import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RequirePermissions } from '../auth/decorators/permissions.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('contacts')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Post()
  @RequirePermissions('contacts:create')
  create(@GetUser('tenantId') tenantId: string, @Body() createContactDto: any) {
    return this.contactsService.create(tenantId, createContactDto);
  }

  @Get()
  @RequirePermissions('contacts:read')
  findAll(@GetUser('tenantId') tenantId: string, @Query('companyId') companyId?: string) {
    return this.contactsService.findAll(tenantId, companyId);
  }

  @Get(':id')
  @RequirePermissions('contacts:read')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.contactsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @RequirePermissions('contacts:update')
  update(@GetUser('tenantId') tenantId: string, @Param('id') id: string, @Body() updateContactDto: any) {
    return this.contactsService.update(tenantId, id, updateContactDto);
  }

  @Delete(':id')
  @RequirePermissions('contacts:delete')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.contactsService.remove(tenantId, id);
  }
}
