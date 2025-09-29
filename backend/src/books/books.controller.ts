import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { QueryBooksDto } from './dto/query-books.dto';
import { AuditService } from '../audit/audit.service';
import { Prisma } from '@prisma/client';

@ApiTags('Books')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('books')
export class BooksController {
  constructor(
    private books: BooksService,
    private audit: AuditService,
  ) {}

  @Get()
  list(@Query() q: QueryBooksDto) {
    return this.books.list(q.search, q.page, q.limit);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.books.get(id);
  }

  @Post()
  @Roles('ADMIN')
  async create(@Body() dto: CreateBookDto, @Req() req: any) {
    const created = await this.books.create(dto);
    await this.audit.log(
      req.user.sub,
      'BOOK',
      created.id,
      'CREATE',
      Prisma.JsonNull,
      created,
    );
    return created;
  }

  @Patch(':id')
  @Roles('ADMIN')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateBookDto,
    @Req() req: any,
  ) {
    const before = await this.books.get(id);
    const updated = await this.books.update(id, dto);
    await this.audit.log(req.user.sub, 'BOOK', id, 'UPDATE', before, updated);
    return updated;
  }

  @Delete(':id')
  @Roles('ADMIN')
  async remove(@Param('id') id: string, @Req() req: any) {
    const before = await this.books.get(id);
    const deleted = await this.books.remove(id);
    await this.audit.log(
      req.user.sub,
      'BOOK',
      id,
      'DELETE',
      before,
      Prisma.JsonNull,
    );
    return deleted;
  }
}
