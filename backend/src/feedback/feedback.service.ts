import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FeedbackService {
  constructor(private prisma: PrismaService) {}

  async listForBook(
    bookId: string,
    page: number,
    limit: number,
    includeAllStatuses = false,
  ) {
    const where = {
      bookId,
      ...(includeAllStatuses ? {} : { status: 'approved' as const }),
    };
    const [total, data] = await Promise.all([
      this.prisma.feedback.count({ where }),
      this.prisma.feedback.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    return { data, meta: { page, limit, total } };
  }

  async create(
    bookId: string,
    userId: string,
    rating: number,
    comment: string,
  ) {
    try {
      return await this.prisma.feedback.create({
        data: { bookId, userId, rating, comment },
      });
    } catch (e: any) {
      if (e?.code === 'P2002')
        throw new BadRequestException(
          'You already left feedback for this book',
        );
      throw e;
    }
  }

  async findPending() {
    return this.prisma.feedback.findMany({
      where: { status: 'pending' },
      include: { book: true },
    });
  }

  async updateStatus(id: string, status: 'approved' | 'rejected' | 'pending') {
    return this.prisma.feedback.update({ where: { id }, data: { status } });
  }
}
