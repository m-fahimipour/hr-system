import { SetMetadata } from '@nestjs/common';
import { TUserRole } from '~/src/modules/users/types/user.type';

export const PERMITTED_ROLES = 'permittedRoles';
export const PermittedRoles = (...roles: TUserRole[]) =>
  SetMetadata(PERMITTED_ROLES, roles);
