import { AdminService } from '../../src/admin/admin.service';
import { mockPrisma } from '../utils/mock-prisma';

describe('AdminService', () => {
  const prisma = mockPrisma();
  const svc = new AdminService(prisma as any);

  it('metrics aggregates counts', async () => {
    prisma.user.count.mockResolvedValue(2);
    prisma.book.count.mockResolvedValue(3);
    prisma.feedback.count.mockResolvedValue(1);
    await expect(svc.metrics()).resolves.toEqual({
      users: 2,
      books: 3,
      pendingFeedback: 1,
    });
  });
});
