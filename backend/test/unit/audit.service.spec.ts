import { AuditService } from '../../src/audit/audit.service';
import { mockPrisma } from '../utils/mock-prisma';

describe('AuditService', () => {
  const prisma = mockPrisma();
  const svc = new AuditService(prisma as any);

  beforeEach(() => jest.resetAllMocks());

  it('log writes full payload', async () => {
    prisma.auditLog.create.mockResolvedValue({ id: 'a1' });
    await svc.log('u1', 'BOOK' as any, 'b1', 'CREATE' as any, null, {
      title: 'T',
    });
    expect(prisma.auditLog.create).toHaveBeenCalledWith({
      data: {
        actorId: 'u1',
        entity: 'BOOK',
        entityId: 'b1',
        action: 'CREATE',
        before: null,
        after: { title: 'T' },
      },
    });
  });

  it('list uses pagination and order', async () => {
    prisma.auditLog.findMany.mockResolvedValue([{ id: 'a1' }]);
    await svc.list(2, 50);
    expect(prisma.auditLog.findMany).toHaveBeenCalledWith({
      skip: 50,
      take: 50,
      orderBy: { createdAt: 'desc' },
    });
  });
});
