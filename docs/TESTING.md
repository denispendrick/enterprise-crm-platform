# Testing Guide

## Overview

This project uses industry-standard testing tools:
- **Backend**: Jest, Supertest
- **Frontend**: Jest, React Testing Library

## Running Tests

### Backend Tests

```bash
cd backend
npm run test           # Run all tests
npm run test:watch     # Watch mode
npm run test:cov       # With coverage
```

### Frontend Tests

```bash
cd frontend
npm run test           # Run all tests
npm run test:watch     # Watch mode
```

## Writing Tests

### Backend Unit Tests

```typescript
describe('AuthService', () => {
  it('should hash password correctly', async () => {
    const password = 'test123';
    const hashed = await hashPassword(password);
    expect(hashed).not.toBe(password);
  });
});
```

### Backend E2E Tests

```typescript
describe('POST /auth/login', () => {
  it('should return token for valid credentials', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@test.com', password: 'password' })
      .expect(200)
      .expect((res) => {
        expect(res.body.token).toBeDefined();
      });
  });
});
```

### Frontend Component Tests

```typescript
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

## Test Coverage

Aim for:
- Minimum 80% coverage for backend
- Minimum 70% coverage for frontend
- 100% coverage for critical paths (auth, payments)

## Best Practices

1. Write tests alongside features
2. Test behavior, not implementation
3. Use meaningful test descriptions
4. Keep tests simple and focused
5. Mock external dependencies
6. Clean up after tests
7. Use test fixtures for complex data
