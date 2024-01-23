import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, userId: string, data: any) {
    return this.prisma.task.create({
      data: { ...data, tenantId, createdById: userId },
      include: { assignedTo: true, deal: true },
    });
  }

  async findAll(tenantId: string, status?: string, assignedToId?: string) {
    const where: any = { tenantId };
    if (status) where.status = status;
    if (assignedToId) where.assignedToId = assignedToId;
    return this.prisma.task.findMany({
      where,
      include: { assignedTo: true, deal: true },
      orderBy: { dueDate: 'asc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, tenantId },
      include: { assignedTo: true, deal: true, createdBy: true },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(tenantId: string, id: string, data: any) {
    await this.findOne(tenantId, id);
    return this.prisma.task.update({
      where: { id },
      data,
      include: { assignedTo: true, deal: true },
    });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.task.delete({ where: { id } });
  }
}
