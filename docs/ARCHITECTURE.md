# Architecture Overview

## System Architecture

The Enterprise CRM Platform follows a modern, scalable architecture:

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│   Next.js   │────────▶│   NestJS    │────────▶│  PostgreSQL  │
│  Frontend   │  HTTP   │   Backend   │  Prisma │   Database   │
└─────────────┘         └─────────────┘         └──────────────┘
```

## Frontend Architecture

### Technology Stack
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand (global), React Query (server state)
- **Type Safety**: TypeScript

### Directory Structure

```
frontend/
├── app/              # Next.js app router pages
├── components/       # Reusable components
├── hooks/            # Custom React hooks
├── lib/              # Utilities and configurations
└── types/            # TypeScript type definitions
```

## Backend Architecture

### Technology Stack
- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT with Passport
- **Validation**: class-validator

### Directory Structure

```
backend/src/
├── auth/             # Authentication module
├── users/            # User management
├── contacts/         # Contact management
├── companies/        # Company management
├── deals/            # Deal pipeline
├── tasks/            # Task management
├── workflows/        # Automation engine
├── custom-fields/    # Dynamic fields
├── dashboards/       # Analytics
└── activity-logs/    # Audit trail
```

### Design Patterns

1. **Module Pattern**: Each feature is encapsulated in a NestJS module
2. **Repository Pattern**: Prisma acts as the data access layer
3. **Dependency Injection**: NestJS's built-in DI container
4. **Guard Pattern**: JWT and permissions guards for authorization
5. **Decorator Pattern**: Custom decorators for common operations

## Database Schema

### Multi-Tenancy

The system uses row-level multi-tenancy:
- All tables have a `tenantId` foreign key
- Tenant isolation enforced at the application layer
- Indexes on `tenantId` for query performance

### RBAC

Role-based access control:
- `Role` table defines permissions
- `User` table links to roles
- Permissions checked via guards

## Security

1. **Authentication**: JWT tokens with secure secrets
2. **Authorization**: Permission-based access control
3. **Data Isolation**: Tenant-scoped queries
4. **Input Validation**: DTO validation on all endpoints
5. **SQL Injection Protection**: Prisma parameterized queries

## Scalability

### Horizontal Scaling
- Stateless backend (JWT in headers)
- Database connection pooling
- Load balancing ready

### Caching Strategy
- Frontend: React Query caching
- Backend: Can add Redis for session/data caching

### Database Optimization
- Indexed foreign keys and frequently queried fields
- Cascade deletes for data integrity
- Optimized queries with Prisma

## Monitoring and Logging

- Structured logging in backend
- Error tracking (can integrate Sentry)
- Activity logs for audit trail
- Performance monitoring (can add APM tools)
