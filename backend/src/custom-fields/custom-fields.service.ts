import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CustomFieldsService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, data: any) {
    return this.prisma.customField.create({
      data: { ...data, tenantId },
    });
  }

  async findAll(tenantId: string, entityType?: string) {
    const where: any = { tenantId, isActive: true };
    if (entityType) where.entityType = entityType;
    return this.prisma.customField.findMany({
      where,
      orderBy: { order: 'asc' },
    });
  }

  async update(tenantId: string, id: string, data: any) {
    return this.prisma.customField.update({
      where: { id },
      data,
    });
  }

  async remove(tenantId: string, id: string) {
    return this.prisma.customField.delete({ where: { id } });
  }
}
