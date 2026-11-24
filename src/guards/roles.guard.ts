import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { IS_PUBLIC_ROUTE } from '~/src/decorators/public-route.decorator';
import { PERMITTED_ROLES } from '~/src/decorators/roles.decorator';
import { IAccessTokenPayload } from '~/src/modules/auth/types';
import { TUserRole } from '~/src/modules/users/types/user.type';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: Request = context.switchToHttp().getRequest();

    // Check if the route is public
    const isPublicRoute: boolean = this.reflector.getAllAndOverride(
      IS_PUBLIC_ROUTE,
      [context.getHandler(), context.getClass()],
    );

    if (isPublicRoute) {
      return true;
    }

    // Get the user role from the request object
    const userRole: TUserRole = (request.user as IAccessTokenPayload).role;
    const roles: TUserRole[] = this.reflector.getAllAndOverride(
      PERMITTED_ROLES,
      [context.getHandler(), context.getClass()],
    );

    if (!roles || !roles.length || !roles.includes(userRole)) {
      throw new ForbiddenException('Access Forbidden!!!');
    }

    return true;
  }
}
