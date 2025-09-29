import { FeedbackService } from '../../src/feedback/feedback.service';
import { BadRequestException } from '@nestjs/common';
import { mockPrisma } from '../utils/mock-prisma';

describe('FeedbackService', () => {
  const prisma = mockPrisma();
  const svc = new FeedbackService(prisma as any);

  beforeEach(() => jest.resetAllMocks());

  it('listForBook filters approved by default with pagination', async () => {
    prisma.feedback.count.mockResolvedValue(1);
    prisma.feedback.findMany.mockResolvedValue([
      { id: 'f1', status: 'approved' },
    ]);
    const out = await svc.listForBook('b1', 1, 10, false);
    expect(prisma.feedback.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { bookId: 'b1', status: 'approved' } }),
    );
    expect(out.meta.total).toBe(1);
  });

  it('create maps unique error to BadRequestException', async () => {
    const e: any = new Error('P2002');
    e.code = 'P2002';
    prisma.feedback.create.mockRejectedValue(e);
    await expect(svc.create('b', 'u', 5, 'c')).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  it('findPending returns pending + book include', async () => {
    prisma.feedback.findMany.mockResolvedValue([{ id: 'f1' }]);
    await expect(svc.findPending()).resolves.toEqual([{ id: 'f1' }]);
    expect(prisma.feedback.findMany).toHaveBeenCalledWith({
      where: { status: 'pending' },
      include: { book: true },
    });
  });

  it('updateStatus updates row', async () => {
    prisma.feedback.update.mockResolvedValue({ id: 'f1', status: 'approved' });
    await expect(svc.updateStatus('f1', 'approved')).resolves.toEqual({
      id: 'f1',
      status: 'approved',
    });
  });
});
