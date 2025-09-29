import { AuthService } from '../../src/auth/auth.service';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { UnauthorizedException } from '@nestjs/common';
import { mockPrisma } from '../utils/mock-prisma';

jest.mock('argon2');

describe('AuthService', () => {
  const prisma = mockPrisma();
  const jwt = new JwtService({});

  const service = new AuthService(prisma as any, jwt);

  beforeEach(() => {
    jest.resetAllMocks();
    process.env.JWT_SECRET = 'test-secret';
    (argon2.hash as any).mockResolvedValue('hashed');
    (argon2.verify as any).mockResolvedValue(true);
  });

  it('register hashes password and returns public user', async () => {
    prisma.user.create.mockResolvedValue({
      id: 'u1',
      email: 'a@b.com',
      role: 'USER',
    });
    const out = await service.register('a@b.com', 'Pass!234');
    expect(argon2.hash).toHaveBeenCalledWith('Pass!234');
    expect(out).toEqual({ id: 'u1', email: 'a@b.com', role: 'USER' });
  });

  it('login success returns JWT and user', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'a@b.com',
      role: 'USER',
      passwordHash: 'hashed',
    });
    const out = await service.login('a@b.com', 'Pass!234');
    expect(out.accessToken).toBeDefined();
    expect(out.user.email).toBe('a@b.com');
  });

  it('login throws on user not found', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.login('x@b.com', 'pw')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('login throws on bad password', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'a@b.com',
      role: 'USER',
      passwordHash: 'hash',
    });
    (argon2.verify as any).mockResolvedValue(false);
    await expect(service.login('a@b.com', 'bad')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
