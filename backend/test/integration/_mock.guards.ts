import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AllowAuthGuard implements CanActivate {
  canActivate(_: ExecutionContext) {
    return true;
  }
}

@Injectable()
export class AllowAdminGuard implements CanActivate {
  canActivate(_: ExecutionContext) {
    return true;
  }
}
