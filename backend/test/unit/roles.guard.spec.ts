import { RolesGuard } from '../../src/common/guards/roles.guard';
import { Reflector } from '@nestjs/core';

function mockCtx(role?: 'ADMIN' | 'USER') {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ user: role ? { role } : undefined }),
    }),
    getHandler: () => ({}),
    getClass: () => ({}),
  } as any;
}

describe('RolesGuard', () => {
  it('allows when no roles metadata', () => {
    const guard = new RolesGuard({
      getAllAndOverride: () => undefined,
    } as any as Reflector);
    expect(guard.canActivate(mockCtx())).toBe(true);
  });

  it('denies when role missing', () => {
    const guard = new RolesGuard({ getAllAndOverride: () => ['ADMIN'] } as any);
    expect(guard.canActivate(mockCtx(undefined))).toBe(false);
  });

  it('allows when role matches', () => {
    const guard = new RolesGuard({ getAllAndOverride: () => ['ADMIN'] } as any);
    expect(guard.canActivate(mockCtx('ADMIN'))).toBe(true);
  });
});
