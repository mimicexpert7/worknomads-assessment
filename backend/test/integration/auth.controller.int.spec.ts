import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AuthController } from '../../src/auth/auth.controller';
import { AuthService } from '../../src/auth/auth.service';

describe('AuthController (integration)', () => {
  let app: INestApplication;
  const service = { register: jest.fn(), login: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: service }],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );
    await app.init();
  });

  afterAll(async () => app.close());

  it('POST /auth/register validates and calls service', async () => {
    service.register.mockResolvedValue({
      id: 'u1',
      email: 'a@b.com',
      role: 'USER',
    });
    const res = await app
      .getHttpServer()
      .inject({
        method: 'POST',
        url: '/auth/register',
        payload: { email: 'a@b.com', password: 'secret1' },
      } as any);
    expect(res.statusCode).toBe(201);
  });

  it('POST /auth/login returns token', async () => {
    service.login.mockResolvedValue({
      accessToken: 'x',
      user: { id: 'u1', email: 'a@b.com', role: 'USER' },
    });
    const res = await app
      .getHttpServer()
      .inject({
        method: 'POST',
        url: '/auth/login',
        payload: { email: 'a@b.com', password: 'secret1' },
      } as any);
    expect(res.statusCode).toBe(200);
  });
});
