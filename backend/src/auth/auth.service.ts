import { Injectable, UnauthorizedException, BadRequestException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto, RegisterTenantDto } from './dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const existingUser = await this.prisma.user.findUnique({
      where: {
        tenantId_email: {
          tenantId: dto.tenantId,
          email: dto.email,
        },
      },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName,
        tenantId: dto.tenantId,
        roleId: dto.roleId,
      },
      include: {
        role: true,
        tenant: true,
      },
    });

    const token = this.generateToken(user);
    return {
      user: this.sanitizeUser(user),
      token,
    };
  }

  async registerTenant(dto: RegisterTenantDto) {
    const existingTenant = await this.prisma.tenant.findUnique({
      where: { domain: dto.domain },
    });

    if (existingTenant) {
      throw new ConflictException('Tenant domain already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const tenant = await this.prisma.tenant.create({
      data: {
        name: dto.tenantName,
        domain: dto.domain,
        plan: 'free',
      },
    });

    const adminRole = await this.prisma.role.create({
      data: {
        tenantId: tenant.id,
        name: 'Admin',
        description: 'Full system access',
        isSystem: true,
        permissions: JSON.parse(JSON.stringify([
          'users:*',
          'contacts:*',
          'companies:*',
          'deals:*',
          'tasks:*',
          'workflows:*',
          'dashboards:*',
          'roles:*',
          'settings:*',
        ])),
      },
    });

    await this.prisma.role.create({
      data: {
        tenantId: tenant.id,
        name: 'Manager',
        description: 'Manage team and data',
        isSystem: true,
        permissions: JSON.parse(JSON.stringify([
          'contacts:*',
          'companies:*',
          'deals:*',
          'tasks:*',
          'dashboards:read',
        ])),
      },
    });

    await this.prisma.role.create({
      data: {
        tenantId: tenant.id,
        name: 'Sales',
        description: 'Sales team member',
        isSystem: true,
        permissions: JSON.parse(JSON.stringify([
          'contacts:read',
          'contacts:create',
          'contacts:update',
          'companies:read',
          'deals:*',
          'tasks:*',
        ])),
      },
    });

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName,
        tenantId: tenant.id,
        roleId: adminRole.id,
      },
      include: {
        role: true,
        tenant: true,
      },
    });

    const token = this.generateToken(user);
    return {
      user: this.sanitizeUser(user),
      tenant,
      token,
    };
  }

  async login(dto: LoginDto) {
    let user;

    if (dto.tenantDomain) {
      const tenant = await this.prisma.tenant.findUnique({
        where: { domain: dto.tenantDomain },
      });

      if (!tenant) {
        throw new UnauthorizedException('Invalid credentials');
      }

      user = await this.prisma.user.findUnique({
        where: {
          tenantId_email: {
            tenantId: tenant.id,
            email: dto.email,
          },
        },
        include: {
          role: true,
          tenant: true,
        },
      });
    } else {
      user = await this.prisma.user.findFirst({
        where: {
          email: dto.email,
        },
        include: {
          role: true,
          tenant: true,
        },
      });
    }

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is inactive');
    }

    if (!user.tenant.isActive) {
      throw new UnauthorizedException('Tenant account is inactive');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const token = this.generateToken(user);
    return {
      user: this.sanitizeUser(user),
      token,
    };
  }

  async validateUser(userId: string, tenantId: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        id: userId,
        tenantId: tenantId,
        isActive: true,
      },
      include: {
        role: true,
        tenant: true,
      },
    });

    if (!user || !user.tenant.isActive) {
      return null;
    }

    return user;
  }

  private generateToken(user: any): string {
    const payload = {
      sub: user.id,
      email: user.email,
      tenantId: user.tenantId,
      roleId: user.roleId,
      permissions: user.role.permissions,
    };
    return this.jwtService.sign(payload);
  }

  private sanitizeUser(user: any) {
    const { password, ...sanitized } = user;
    return sanitized;
  }

  async getProfile(userId: string, tenantId: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        id: userId,
        tenantId: tenantId,
      },
      include: {
        role: true,
        tenant: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.sanitizeUser(user);
  }
}
