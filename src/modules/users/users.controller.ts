import {
  BadRequestException,
  Controller,
  Get,
  HttpStatus,
  Param,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from '~/src/modules/users/users.service';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    throw new BadRequestException({
      message: 'test',
      code: 'test',
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }

  @Get(':id')
  async findOne(@Param('id') userId: string) {}
}
