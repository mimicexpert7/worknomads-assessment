import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AuditController } from '../../src/audit/audit.controller';
import { AuditService } from '../../src/audit/audit.service';
import { JwtAuthGuard } from '../../src/common/guards/jwt-auth.guard';
import { RolesGuard } from '../../src/common/guards/roles.guard';
import { AllowAdminGuard, AllowAuthGuard } from './_mocks.guards';

describe('AuditController (integration)', () => {
  let app: INestApplication;
  const audit = { list: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AuditController],
      providers: [{ provide: AuditService, useValue: audit }],
    })
      .overrideGuard(JwtAuthGuard)
      .useClass(AllowAuthGuard)
      .overrideGuard(RolesGuard)
      .useClass(AllowAdminGuard)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => app.close());

  it('GET /admin/audit returns paginated list', async () => {
    audit.list.mockResolvedValue({
      data: [{ id: 'a1' }],
      meta: { page: 1, limit: 50, total: 1 },
    });
    const res = await app
      .getHttpServer()
      .inject({ method: 'GET', url: '/admin/audit?page=1&limit=50' } as any);
    expect(res.statusCode).toBe(200);
  });
});
