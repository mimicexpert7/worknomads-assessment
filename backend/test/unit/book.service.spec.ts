import { BooksService } from '../../src/books/books.service';
import { NotFoundException } from '@nestjs/common';
import { mockPrisma } from '../utils/mock-prisma';

describe('BooksService', () => {
  const prisma = mockPrisma();
  const svc = new BooksService(prisma as any);

  beforeEach(() => jest.resetAllMocks());

  it('list builds search filter and returns meta', async () => {
    prisma.book.count.mockResolvedValue(2);
    prisma.book.findMany.mockResolvedValue([{ id: 'b1' }, { id: 'b2' }]);
    const out = await svc.list('abc', 2, 10);
    expect(prisma.book.count).toHaveBeenCalledWith({
      where: {
        OR: [
          { title: { contains: 'abc', mode: 'insensitive' } },
          { author: { contains: 'abc', mode: 'insensitive' } },
          { isbn: { contains: 'abc' } },
        ],
      },
    });
    expect(out.meta).toEqual({ page: 2, limit: 10, total: 2 });
  });

  it('get throws 404 when missing', async () => {
    prisma.book.findUnique.mockResolvedValue(null);
    await expect(svc.get('nope')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('create/update/remove proxies to prisma', async () => {
    prisma.book.create.mockResolvedValue({ id: 'b1' });
    prisma.book.update.mockResolvedValue({ id: 'b1', title: 't' });
    prisma.book.delete.mockResolvedValue({ id: 'b1' });

    await expect(
      svc.create({ title: 't', author: 'a', isbn: 'i' }),
    ).resolves.toEqual({ id: 'b1' });
    await expect(svc.update('b1', { title: 't' })).resolves.toEqual({
      id: 'b1',
      title: 't',
    });
    await expect(svc.remove('b1')).resolves.toEqual({ id: 'b1' });
  });
});
