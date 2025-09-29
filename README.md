# 📚 Book Management Portal

A full-stack web application for managing a collection of books with authentication, CRUD operations, filtering, pagination, feedback submission, audit logs, and role-based admin dashboards.

---

## 🚀 Tech Stack

**Frontend**

-   [Next.js](https://nextjs.org/) (TypeScript)
-   [Material UI](https://mui.com/)
-   [React Query](https://tanstack.com/query/latest) for data fetching/cache
-   [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) for validation
-   [NextAuth.js](https://next-auth.js.org/) (JWT mode) or custom JWT handling
-   Dark mode toggle, responsive layout

**Backend**

-   [NestJS](https://nestjs.com/) (TypeScript)
-   [Prisma](https://www.prisma.io/) ORM (SQLite default, SQL Server optional)
-   JWT authentication & RBAC guards
-   Swagger/OpenAPI documentation
-   Rate limiting via `@nestjs/throttler`
-   Jest for unit, integration, and e2e tests

-   Admin Credential:
    admin@example.com
    Admin!234

**DevOps**

-   Dockerfiles for frontend & backend
-   Docker Compose for local development
-   GitHub Actions CI (lint, test coverage, build, docker build)
-   `.env` files for both apps

## Setup

### 1. Backend (NestJS + Prisma)

```bash
cd backend
pnpm install
pnpm prisma generate
pnpm prisma db push
pnpm prisma:seed
pnpm start:dev
```

API runs at: http://localhost:3001/api/v1
Swagger UI: http://localhost:3001/api/docs

### 2. Frontend (NExt.js)

```bash
cd frontend
pnpm install
pnpm dev
```

## Docker Setup

```bash
docker compose up --build
```

## Testing

### Backend

Unit tests: services, guards, filters

Integration tests: controllers + DTO validation

E2E tests: API endpoints with SQLite (Supertest)

### Frontend

Jest + React Testing Library

Component tests + page tests

Goal: >90% coverage

## Future Consideration

Deployment manifests (Kubernetes / Helm)

Monitoring (Prometheus, Grafana)

Error tracking (Sentry)

CI auto-deploy to staging/production
