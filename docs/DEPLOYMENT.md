# Deployment Guide

## Prerequisites

- Node.js 18 or higher
- PostgreSQL 14 or higher
- npm or yarn

## Environment Variables

### Backend

Create `backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/crm"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=production
FRONTEND_URL="https://your-domain.com"
```

### Frontend

Create `frontend/.env.production`:

```env
NEXT_PUBLIC_API_URL="https://api.your-domain.com/api"
```

## Database Setup

1. Create PostgreSQL database:

```bash
createdb crm
```

2. Run migrations:

```bash
cd backend
npm run prisma:migrate
```

## Build

### Backend

```bash
cd backend
npm install
npm run build
```

### Frontend

```bash
cd frontend
npm install
npm run build
```

## Running in Production

### Backend

```bash
cd backend
npm run start:prod
```

### Frontend

```bash
cd frontend
npm run start
```

## Docker Deployment

Coming soon...

## Cloud Deployment

### Vercel (Frontend)

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy

### Railway (Backend + Database)

1. Create new project in Railway
2. Add PostgreSQL service
3. Add backend service
4. Set environment variables
5. Deploy

## Monitoring

- Set up logging and monitoring
- Configure error tracking (e.g., Sentry)
- Set up uptime monitoring

## Backup

Regular database backups are recommended:

```bash
pg_dump crm > backup.sql
```
