import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardsService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, data: any) {
    return this.prisma.dashboard.create({
      data: { ...data, tenantId },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.dashboard.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    return this.prisma.dashboard.findFirst({
      where: { id, tenantId },
    });
  }

  async update(tenantId: string, id: string, data: any) {
    return this.prisma.dashboard.update({
      where: { id },
      data,
    });
  }

  async remove(tenantId: string, id: string) {
    return this.prisma.dashboard.delete({ where: { id } });
  }

  async getStats(tenantId: string) {
    const [totalContacts, totalCompanies, totalDeals, totalTasks] = await Promise.all([
      this.prisma.contact.count({ where: { tenantId } }),
      this.prisma.company.count({ where: { tenantId } }),
      this.prisma.deal.count({ where: { tenantId } }),
      this.prisma.task.count({ where: { tenantId, status: { not: 'completed' } } }),
    ]);

    const dealsByStage = await this.prisma.deal.groupBy({
      by: ['stage'],
      where: { tenantId },
      _count: true,
      _sum: { value: true },
    });

    return {
      totalContacts,
      totalCompanies,
      totalDeals,
      totalTasks,
      dealsByStage,
    };
  }
}
