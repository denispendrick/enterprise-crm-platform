import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkflowsService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, userId: string, data: any) {
    return this.prisma.workflow.create({
      data: {
        ...data,
        tenantId,
        createdById: userId,
      },
      include: {
        createdBy: true,
      },
    });
  }

  async findAll(tenantId: string, isActive?: boolean) {
    const where: any = { tenantId };
    if (isActive !== undefined) {
      where.isActive = isActive;
    }
    return this.prisma.workflow.findMany({
      where,
      include: {
        createdBy: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const workflow = await this.prisma.workflow.findFirst({
      where: { id, tenantId },
      include: {
        createdBy: true,
      },
    });

    if (!workflow) {
      throw new NotFoundException('Workflow not found');
    }

    return workflow;
  }

  async update(tenantId: string, id: string, data: any) {
    await this.findOne(tenantId, id);
    return this.prisma.workflow.update({
      where: { id },
      data,
      include: {
        createdBy: true,
      },
    });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.workflow.delete({
      where: { id },
    });
  }

  async executeWorkflows(tenantId: string, triggerType: string, entityData: any) {
    const workflows = await this.getActiveWorkflows(tenantId, triggerType);

    for (const workflow of workflows) {
      if (this.shouldExecuteWorkflow(workflow, entityData)) {
        await this.executeWorkflowActions(tenantId, triggerType, workflow, entityData);
      }
    }

    return { executed: true };
  }

  private async getActiveWorkflows(tenantId: string, triggerType: string) {
    return this.prisma.workflow.findMany({
      where: {
        tenantId,
        triggerType,
        isActive: true,
      },
    });
  }

  private shouldExecuteWorkflow(workflow: any, entityData: any): boolean {
    const conditions = workflow.conditions as any;

    if (!conditions?.rules || !Array.isArray(conditions.rules)) {
      return true;
    }

    const operator = conditions.operator || 'AND';
    return operator === 'AND'
      ? this.evaluateAndConditions(conditions.rules, entityData)
      : this.evaluateOrConditions(conditions.rules, entityData);
  }

  private evaluateAndConditions(rules: any[], entityData: any): boolean {
    return rules.every(rule => this.evaluateRule(rule, entityData));
  }

  private evaluateOrConditions(rules: any[], entityData: any): boolean {
    return rules.some(rule => this.evaluateRule(rule, entityData));
  }

  private evaluateRule(rule: any, entityData: any): boolean {
    if (!rule.field || !rule.operator || rule.value === undefined) {
      return true;
    }

    const fieldValue = this.getNestedValue(entityData, rule.field);
    return this.evaluateOperator(rule.operator, fieldValue, rule.value);
  }

  private evaluateOperator(operator: string, fieldValue: any, ruleValue: any): boolean {
    const operators = {
      equals: () => fieldValue === ruleValue,
      not_equals: () => fieldValue !== ruleValue,
      contains: () => this.evaluateContains(fieldValue, ruleValue),
      not_contains: () => !this.evaluateContains(fieldValue, ruleValue),
      greater_than: () => Number(fieldValue) > Number(ruleValue),
      less_than: () => Number(fieldValue) < Number(ruleValue),
      greater_than_or_equal: () => Number(fieldValue) >= Number(ruleValue),
      less_than_or_equal: () => Number(fieldValue) <= Number(ruleValue),
      is_empty: () => this.isEmpty(fieldValue),
      is_not_empty: () => !this.isEmpty(fieldValue),
    };

    const evaluator = operators[operator];
    return evaluator ? evaluator() : false;
  }

  private evaluateContains(fieldValue: any, ruleValue: any): boolean {
    if (typeof fieldValue === 'string') {
      return fieldValue.includes(ruleValue);
    }
    if (Array.isArray(fieldValue)) {
      return fieldValue.includes(ruleValue);
    }
    return false;
  }

  private isEmpty(value: any): boolean {
    return value === null || value === undefined || value === '';
  }

  private async executeWorkflowActions(
    tenantId: string,
    triggerType: string,
    workflow: any,
    entityData: any,
  ) {
    const actions = workflow.actions as any;

    if (!actions || !Array.isArray(actions)) {
      return;
    }

    for (const action of actions) {
      try {
        await this.executeAction(tenantId, triggerType, action, entityData);
      } catch (error) {
        console.error('Error executing workflow action:', error);
      }
    }
  }

  private async executeAction(
    tenantId: string,
    triggerType: string,
    action: any,
    entityData: any,
  ) {
    const actionExecutors = {
      create_task: () => this.executeCreateTask(tenantId, action, entityData),
      update_field: () => this.executeUpdateField(triggerType, action, entityData),
      send_notification: () => this.executeSendNotification(action),
      webhook: () => this.executeWebhook(action),
    };

    const executor = actionExecutors[action.type];
    if (executor) {
      await executor();
    }
  }

  private async executeCreateTask(tenantId: string, action: any, entityData: any) {
    await this.prisma.task.create({
      data: {
        tenantId,
        title: this.replacePlaceholders(action.data.title, entityData),
        description: this.replacePlaceholders(action.data.description, entityData),
        priority: action.data.priority || 'medium',
        status: 'pending',
        assignedToId: action.data.assignedToId,
        createdById: action.data.assignedToId,
        dealId: entityData.id,
        dueDate: action.data.dueDate ? new Date(action.data.dueDate) : null,
      },
    });
  }

  private async executeUpdateField(triggerType: string, action: any, entityData: any) {
    const entityTypeMap = {
      deal_: 'deal',
      contact_: 'contact',
      task_: 'task',
    };

    const entityType = Object.keys(entityTypeMap).find(prefix =>
      triggerType.startsWith(prefix)
    );

    if (entityType) {
      const model = entityTypeMap[entityType];
      await this.prisma[model].update({
        where: { id: entityData.id },
        data: {
          [action.data.field]: action.data.value,
        },
      });
    }
  }

  private async executeSendNotification(action: any) {
    console.log('Sending notification:', action.data.message);
  }

  private async executeWebhook(action: any) {
    console.log('Calling webhook:', action.data.url);
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }

  private replacePlaceholders(template: string, data: any): string {
    if (!template) return '';
    return template.replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, (match, path) => {
      const value = this.getNestedValue(data, path);
      return value !== undefined ? String(value) : match;
    });
  }
}
