import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}
  async metrics() {
    const [users, books, pendingFeedback] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.book.count(),
      this.prisma.feedback.count({ where: { status: 'pending' } }),
    ]);
    return { users, books, pendingFeedback };
  }
}
