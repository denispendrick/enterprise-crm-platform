import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WorkflowsService } from '../workflows/workflows.service';

@Injectable()
export class DealsService {
  constructor(
    private prisma: PrismaService,
    private workflowsService: WorkflowsService,
  ) {}

  async create(tenantId: string, data: any) {
    const deal = await this.prisma.deal.create({
      data: { ...data, tenantId },
      include: { contact: true, company: true, assignedTo: true },
    });

    await this.workflowsService.executeWorkflows(tenantId, 'deal_created', deal);
    return deal;
  }

  async findAll(tenantId: string, stage?: string, assignedToId?: string) {
    const where: any = { tenantId };
    if (stage) where.stage = stage;
    if (assignedToId) where.assignedToId = assignedToId;

    return this.prisma.deal.findMany({
      where,
      include: { contact: true, company: true, assignedTo: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const deal = await this.prisma.deal.findFirst({
      where: { id, tenantId },
      include: { contact: true, company: true, assignedTo: true, tasks: true },
    });
    if (!deal) throw new NotFoundException('Deal not found');
    return deal;
  }

  async update(tenantId: string, id: string, data: any) {
    const oldDeal = await this.findOne(tenantId, id);
    const deal = await this.prisma.deal.update({
      where: { id },
      data,
      include: { contact: true, company: true, assignedTo: true },
    });

    if (oldDeal.stage !== deal.stage) {
      await this.workflowsService.executeWorkflows(tenantId, 'deal_stage_changed', deal);
    }

    return deal;
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.deal.delete({ where: { id } });
  }

  async getPipelineStats(tenantId: string) {
    const deals = await this.prisma.deal.findMany({
      where: { tenantId },
      select: { stage: true, value: true },
    });

    const stats = deals.reduce((acc, deal) => {
      if (!acc[deal.stage]) {
        acc[deal.stage] = { count: 0, value: 0 };
      }
      acc[deal.stage].count++;
      acc[deal.stage].value += deal.value;
      return acc;
    }, {} as Record<string, { count: number; value: number }>);

    return stats;
  }
}
