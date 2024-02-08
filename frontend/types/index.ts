export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  tenantId: string;
  roleId: string;
  avatar?: string;
  isActive: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  plan: string;
  isActive: boolean;
}

export interface Contact {
  id: string;
  tenantId: string;
  companyId?: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  title?: string;
  company?: Company;
}

export interface Company {
  id: string;
  tenantId: string;
  name: string;
  website?: string;
  industry?: string;
  size?: string;
}

export interface Deal {
  id: string;
  tenantId: string;
  title: string;
  value: number;
  currency: string;
  stage: string;
  probability: number;
  contact?: Contact;
  company?: Company;
}

export interface Task {
  id: string;
  tenantId: string;
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: Date;
}
