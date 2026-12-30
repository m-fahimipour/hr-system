import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from '~/src/modules/companies/entities/company.entity';
import {
  TCreateCompany,
  TUpdateCompany,
} from '~/src/modules/companies/types/company.type';
import { TUser } from '~/src/modules/users/types/user.type';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>,
  ) {}

  async findAll() {
    const companies = await this.companyRepo.findAndCount();

    if (!companies) {
      throw new InternalServerErrorException(
        'پیدا کردن کاربر با مشکل روبه‌رو شده است.',
      );
    }

    return {
      data: companies[0],
      count: companies[1],
    };
  }

  async create(createCompany: TCreateCompany, user: TUser) {
    const newCompany = this.companyRepo.create({
      ...createCompany,
      user: {
        id: user.id,
      },
    });

    const addedCompany = await this.companyRepo.save(newCompany);

    return addedCompany;
  }

  async update(companyId: string, updateCompany: TUpdateCompany) {
    const updatedCompany = await this.companyRepo.update(
      { id: companyId },
      updateCompany,
    );

    if (!updatedCompany.affected || updatedCompany.affected < 1) {
      throw new NotFoundException('شرکت مورد نظر یافت نشد.');
    }

    return {
      status: true,
    };
  }
}
