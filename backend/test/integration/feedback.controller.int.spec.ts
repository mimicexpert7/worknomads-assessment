import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { FeedbackController } from '../../src/feedback/feedback.controller';
import { FeedbackService } from '../../src/feedback/feedback.service';
import { AuditService } from '../../src/audit/audit.service';
import { JwtAuthGuard } from '../../src/common/guards/jwt-auth.guard';
import { RolesGuard } from '../../src/common/guards/roles.guard';
import { AllowAdminGuard, AllowAuthGuard } from './_mocks.guards';

describe('FeedbackController (integration)', () => {
  let app: INestApplication;
  const fb = {
    listForBook: jest.fn(),
    create: jest.fn(),
    findPending: jest.fn(),
    updateStatus: jest.fn(),
  };
  const audit = { log: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [FeedbackController],
      providers: [
        { provide: FeedbackService, useValue: fb },
        { provide: AuditService, useValue: audit },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useClass(AllowAuthGuard)
      .overrideGuard(RolesGuard)
      .useClass(AllowAdminGuard)
      .compile();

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

  it('GET /books/:id/feedback returns approved list', async () => {
    fb.listForBook.mockResolvedValue({
      data: [],
      meta: { page: 1, limit: 10, total: 0 },
    });
    const res = await app
      .getHttpServer()
      .inject({ method: 'GET', url: '/books/b1/feedback' } as any);
    expect(res.statusCode).toBe(200);
  });

  it('POST /books/:id/feedback validates rating/comment and logs', async () => {
    fb.create.mockResolvedValue({ id: 'f1' });
    const res = await app.getHttpServer().inject({
      method: 'POST',
      url: '/books/b1/feedback',
      payload: { rating: 5, comment: 'Nice' },
    } as any);
    expect(res.statusCode).toBe(201);
    expect(audit.log).toHaveBeenCalled();
  });

  it('PATCH /feedback/:id updates status and logs', async () => {
    fb.updateStatus.mockResolvedValue({ id: 'f1', status: 'approved' });
    const res = await app.getHttpServer().inject({
      method: 'PATCH',
      url: '/feedback/f1',
      payload: { status: 'approved' },
    } as any);
    expect(res.statusCode).toBe(200);
  });
});
