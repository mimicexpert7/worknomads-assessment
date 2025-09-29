import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditAction, AuditEntity, Prisma } from '@prisma/client';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}
  log(
    actorId: string,
    entity: AuditEntity,
    entityId: string,
    action: AuditAction,
    before: Prisma.InputJsonValue | Prisma.NullableJsonNullValueInput,
    after: Prisma.InputJsonValue | Prisma.NullableJsonNullValueInput,
  ) {
    return this.prisma.auditLog.create({
      data: {
        actorId,
        entity,
        entityId,
        action,
        before,
        after,
      },
      include: { actor: { select: { email: true } } },
    });
  }
  list(page = 1, limit = 50) {
    return this.prisma.auditLog.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        actor: { select: { email: true } },
      },
    });
  }
}
