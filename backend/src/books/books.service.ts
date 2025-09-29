import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async list(search: string | undefined, page: number, limit: number) {
    const where = search
      ? {
          OR: [
            { title: { contains: search, lte: 'insensitive' } },
            { author: { contains: search, lte: 'insensitive' } },
            { isbn: { contains: search } },
          ],
        }
      : {};
    const [total, data] = await Promise.all([
      this.prisma.book.count({ where }),
      this.prisma.book.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    return { data, meta: { page, limit, total } };
  }

  async get(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  create(dto: CreateBookDto) {
    return this.prisma.book.create({ data: dto });
  }

  update(id: string, dto: UpdateBookDto) {
    return this.prisma.book.update({ where: { id }, data: dto });
  }

  remove(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }
}
