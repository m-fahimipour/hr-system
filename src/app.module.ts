import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import path from 'path';
import { UserModule } from '~/src/modules/users/users.module';
import { APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';
import { AuthModule } from '~/src/modules/auth/auth.module';
import { AccessJwtGuard } from '~/src/modules/auth/guards/access-jwt.guard';
import { SessionsModule } from '~/src/modules/sessions/sessions.module';
import { RefreshTokensModule } from '~/src/modules/refresh-tokens/refreshTokens.module';
import { RolesGuard } from '~/src/guards/roles.guard';
import { CompaniesModule } from '~/src/modules/companies/companies.module';

@Module({
  imports: [
    // config for loading env variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env.development.local',
    }),

    // connect to database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory(configService: ConfigService) {
        return {
          type: 'postgres',
          host: configService.get('DB_HOST') ?? 'localhost',
          port: Number(configService.get('DB_PORT') ?? 5432),
          username: configService.get('DB_USERNAME') ?? 'root',
          password: configService.get('DB_PASSWORD') ?? 'CspianRom001',
          database: configService.get('DB_NAME') ?? 'hr',
          entities: [path.resolve(__dirname + '/**/entities/*.entity.{js,ts}')],
          timezone: 'Z',
          synchronize: Boolean(configService.get('DB_SYNC') ?? false),
          schema: configService.get('DB_SCHEMA') ?? 'public',
        };
      },
    }),

    // Product Modules
    AuthModule,
    UserModule,
    SessionsModule,
    RefreshTokensModule,
    CompaniesModule,
  ],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useClass: ZodValidationPipe,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ZodSerializerInterceptor,
    },
    {
      provide: APP_GUARD,
      useClass: AccessJwtGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
