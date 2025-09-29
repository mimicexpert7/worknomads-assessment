import { PrismaExceptionFilter } from '../../src/filters/prisma-exception.filter';
import { Prisma } from '@prisma/client';

function makeHost() {
  const res: any = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  return {
    switchToHttp: () => ({ getResponse: () => res }),
    res,
  } as any;
}

function makeError(code: string) {
  const err: any = new Prisma.PrismaClientKnownRequestError('msg', {
    code,
    clientVersion: '5.x',
  });
  (err as any).code = code;
  return err;
}

describe('PrismaExceptionFilter', () => {
  it('P2002 -> 409', () => {
    const filter = new PrismaExceptionFilter();
    const host = makeHost();
    filter.catch(makeError('P2002'), host as any);
    expect(host.res.status).toHaveBeenCalledWith(409);
  });

  it('P2025 -> 404', () => {
    const filter = new PrismaExceptionFilter();
    const host = makeHost();
    filter.catch(makeError('P2025'), host as any);
    expect(host.res.status).toHaveBeenCalledWith(404);
  });

  it('default -> 400', () => {
    const filter = new PrismaExceptionFilter();
    const host = makeHost();
    filter.catch(makeError('PXXXX'), host as any);
    expect(host.res.status).toHaveBeenCalledWith(400);
  });
});
