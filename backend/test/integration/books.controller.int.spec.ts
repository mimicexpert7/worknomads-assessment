import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { BooksController } from '../../src/books/books.controller';
import { BooksService } from '../../src/books/books.service';
import { AuditService } from '../../src/audit/audit.service';
import { JwtAuthGuard } from '../../src/common/guards/jwt-auth.guard';
import { RolesGuard } from '../../src/common/guards/roles.guard';
import { AllowAdminGuard, AllowAuthGuard } from './_mocks.guards';

describe('BooksController (integration)', () => {
  let app: INestApplication;
  const books = {
    list: jest.fn(),
    get: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
  const audit = { log: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        { provide: BooksService, useValue: books },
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

  it('GET /books paginated list', async () => {
    books.list.mockResolvedValue({
      data: [],
      meta: { page: 1, limit: 10, total: 0 },
    });
    const res = await app
      .getHttpServer()
      .inject({ method: 'GET', url: '/books?page=1&limit=10&search=' } as any);
    expect(res.statusCode).toBe(200);
  });

  it('POST /books validates body and logs audit', async () => {
    books.create.mockResolvedValue({ id: 'b1' });
    const res = await app
      .getHttpServer()
      .inject({
        method: 'POST',
        url: '/books',
        payload: { title: 'T', author: 'A', isbn: '9780000000000' },
      } as any);
    expect(res.statusCode).toBe(201);
    expect(audit.log).toHaveBeenCalled();
  });
});
