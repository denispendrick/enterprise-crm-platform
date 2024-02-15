# API Documentation

## Base URL

```
http://localhost:3001/api
```

## Authentication

All endpoints except `/auth/login`, `/auth/register`, and `/auth/register-tenant` require authentication.

Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST `/auth/register-tenant`
Register a new tenant and admin user.

**Request:**
```json
{
  "tenantName": "Acme Inc",
  "domain": "acme",
  "email": "admin@acme.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### POST `/auth/login`
Login with email and password.

**Request:**
```json
{
  "email": "admin@acme.com",
  "password": "password123",
  "tenantDomain": "acme"
}
```

### Contacts

#### GET `/contacts`
Get all contacts for the tenant.

#### GET `/contacts/:id`
Get a specific contact.

#### POST `/contacts`
Create a new contact.

#### PATCH `/contacts/:id`
Update a contact.

#### DELETE `/contacts/:id`
Delete a contact.

### Deals

#### GET `/deals`
Get all deals with optional filters.

Query parameters:
- `stage`: Filter by stage
- `assignedToId`: Filter by assigned user

#### GET `/deals/stats/pipeline`
Get pipeline statistics.

### Tasks

#### GET `/tasks`
Get all tasks with optional filters.

Query parameters:
- `status`: Filter by status
- `assignedToId`: Filter by assigned user

## Error Responses

All endpoints return standard HTTP status codes:

- `200 OK`: Success
- `201 Created`: Resource created
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error
