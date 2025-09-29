import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { UpdateFeedbackStatusDto } from './dto/update-feedback-status.dto';
import { Throttle } from '@nestjs/throttler';
import { AuditService } from '../audit/audit.service';
import { Prisma } from '@prisma/client';

@ApiTags('Feedback')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class FeedbackController {
  constructor(
    private fb: FeedbackService,
    private audit: AuditService,
  ) {}

  @Get('books/:id/feedback')
  listApproved(
    @Param('id') bookId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.fb.listForBook(bookId, Number(page), Number(limit), false);
  }

  @Post('books/:id/feedback')
  @Throttle({ default: { ttl: 30, limit: 3 } })
  async submit(
    @Param('id') bookId: string,
    @Body() dto: CreateFeedbackDto,
    @Req() req: any,
  ) {
    const created = await this.fb.create(
      bookId,
      req.user.sub,
      dto.rating,
      dto.comment,
    );
    await this.audit.log(
      req.user.sub,
      'FEEDBACK',
      created.id,
      'CREATE',
      Prisma.JsonNull,
      created,
    );
    return created;
  }

  @Get('feedback')
  @Roles('ADMIN')
  findPending() {
    return this.fb.findPending();
  }

  @Patch('feedback/:id')
  @Roles('ADMIN')
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateFeedbackStatusDto,
    @Req() req: any,
  ) {
    const before = await this.fb.updateStatus(id, dto.status);
    const updated = await this.fb.updateStatus(id, dto.status);
    await this.audit.log(
      req.user.sub,
      'FEEDBACK',
      id,
      dto.status === 'approved' ? 'APPROVE' : 'REJECT',
      before,
      updated,
    );
    return updated;
  }
}
