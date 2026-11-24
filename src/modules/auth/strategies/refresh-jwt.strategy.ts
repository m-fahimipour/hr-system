import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import type { Request } from 'express';
import {
  ExtractJwt,
  Strategy,
  StrategyOptionsWithoutRequest,
} from 'passport-jwt';
import { IRefreshProps, IRefreshTokenPayload } from '~/src/modules/auth/types';
import { SessionsService } from '~/src/modules/sessions/sessions.service';
import { UsersService } from '~/src/modules/users/users.service';

@Injectable()
export class RefreshJWTStrategy extends PassportStrategy(
  Strategy,
  'refresh-token-jwt',
) {
  constructor(
    private readonly usersService: UsersService,
    private readonly sessionsService: SessionsService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        // eslint-disable-next-line @typescript-eslint/unbound-method
        RefreshJWTStrategy.ExtractJWTFromCookie,
      ]),
      algorithms: [
        process.env.JWT_ALGORITHM,
      ] as StrategyOptionsWithoutRequest['algorithms'],
      secretOrKey: process.env.JWT_REFRESH_SECRET,
      ignoreExpiration: false,
    });
  }

  async validate(payload: IRefreshTokenPayload): Promise<IRefreshProps> {
    const user = await this.usersService.findOne(payload.sub);
    const session = await this.sessionsService.findOne(payload.sid);

    if (session.revokedAt) throw new UnauthorizedException('Revoked Access!');

    return {
      userInfo: user,
      sid: payload.sid,
      jti: payload.jti,
    };
  }

  private static ExtractJWTFromCookie(request: Request) {
    const refreshToken: unknown = request.cookies?.['refreshToken'];

    if (!refreshToken) {
      throw new ForbiddenException('Forbidden Access!');
    }

    return typeof refreshToken === 'string' ? refreshToken : '';
  }
}
