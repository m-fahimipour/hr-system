import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { CreateUserDto } from '~/src/modules/users/dto/user.dto';
import { User } from '~/src/modules/users/entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto, manager?: EntityManager) {
    const repo = manager ? manager.getRepository(User) : this.userRepository;

    const userObject = repo.create(createUserDto);
    userObject.password = createUserDto.password;

    return await repo.save(userObject);
  }

  async findOne(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('کابری با این مشخصات یافت نشد!');
    }

    return user;
  }

  async findByPhoneNumber(phoneNumber: string) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.hashPassword')
      .where('user.phoneNumber = :phoneNumber', { phoneNumber })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('مشخصات وارد شده اشتباه است!');
    }

    return user;
  }
}
