import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import * as argon2 from 'argon2';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('App E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let server: any;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );
    app.setGlobalPrefix('api/v1');

    await app.init();
    server = app.getHttpServer();
    prisma = app.get(PrismaService);

    // Create admin after schema exists
    await prisma.user.upsert({
      where: { email: 'admin@example.com' },
      update: {},
      create: {
        email: 'admin@example.com',
        passwordHash: await argon2.hash('Admin!234'),
        role: 'ADMIN' as any,
      },
    });
  });

  afterAll(async () => {
    await app.close();
  });

  it('full flow: register, login, admin creates book, user feedback, approve, audit visible', async () => {
    // Register & login USER
    await request(server)
      .post('/api/v1/auth/register')
      .send({ email: 'u1@example.com', password: 'Pass!234' })
      .expect(201);

    const userLogin = await request(server)
      .post('/api/v1/auth/login')
      .send({ email: 'u1@example.com', password: 'Pass!234' })
      .expect(200);
    const userToken = userLogin.body.accessToken;

    // Login ADMIN
    const adminLogin = await request(server)
      .post('/api/v1/auth/login')
      .send({ email: 'admin@example.com', password: 'Admin!234' })
      .expect(200);
    const adminToken = adminLogin.body.accessToken;

    // Admin creates a book
    const created = await request(server)
      .post('/api/v1/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Title1', author: 'Author1', isbn: '97800000000999' })
      .expect(201);
    const bookId = created.body.id;

    // List books (pagination parameters coerced)
    await request(server)
      .get('/api/v1/books?page=1&limit=10&search=')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);

    // User posts feedback
    await request(server)
      .post(`/api/v1/books/${bookId}/feedback`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ rating: 5, comment: 'Great!' })
      .expect(201);

    // Duplicate feedback → 400
    await request(server)
      .post(`/api/v1/books/${bookId}/feedback`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ rating: 4, comment: 'Again' })
      .expect(400);

    // Admin reads pending feedback
    const pending = await request(server)
      .get('/api/v1/feedback')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const feedbackId = pending.body[0].id;

    // Approve feedback
    await request(server)
      .patch(`/api/v1/feedback/${feedbackId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'approved' })
      .expect(200);

    // Approved feedback visible on book
    const approved = await request(server)
      .get(`/api/v1/books/${bookId}/feedback`)
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);
    expect(Array.isArray(approved.body.data)).toBe(true);
    expect(approved.body.data.length).toBe(1);

    // Audit visible (depending on your controller shape, it may be array or {data,meta})
    const auditRes = await request(server)
      .get('/api/v1/admin/audit?page=1&limit=50')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const auditList = Array.isArray(auditRes.body)
      ? auditRes.body
      : auditRes.body.data;
    expect(auditList.length).toBeGreaterThan(0);

    // Delete book (accept cascade or constraint)
    const del = await request(server)
      .delete(`/api/v1/books/${bookId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect([200, 400]).toContain(del.statusCode);
  });
});
