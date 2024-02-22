# Enterprise CRM Platform

A comprehensive multi-tenant CRM platform with role-based access control, built with modern web technologies.

## Features

- **Multi-tenant Architecture**: Secure tenant isolation with data segregation
- **Role-Based Access Control (RBAC)**: Granular permissions for different user roles
- **Contact Management**: Comprehensive contact and company management
- **Deal Pipeline**: Visual deal tracking and management
- **Task Automation**: Automated workflows and task assignments
- **Custom Fields**: Flexible custom field system for all entities
- **Workflow Automation**: Rule-based automation engine
- **Reporting Dashboards**: Analytics and insights

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching and caching
- **Zustand** - State management

### Backend
- **NestJS** - Progressive Node.js framework
- **PostgreSQL** - Primary database
- **Prisma** - ORM and database toolkit
- **JWT** - Authentication
- **TypeScript** - Type safety

## Project Structure

```
enterprise-crm-platform/
├── frontend/          # Next.js frontend application
├── backend/           # NestJS backend application
└── package.json       # Root package.json for workspaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd enterprise-crm-platform
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. Run database migrations
```bash
npm run prisma:migrate
```

5. Start development servers
```bash
npm run dev
```

The frontend will be available at http://localhost:3000
The backend API will be available at http://localhost:3001

## Development

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both applications for production
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Documentation

- [API Documentation](docs/API.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Testing Guide](docs/TESTING.md)
- [Workflow Automation](docs/WORKFLOWS.md)

## Support

For support, please open an issue on GitHub.

## License

MIT - See [LICENSE](LICENSE) for details
