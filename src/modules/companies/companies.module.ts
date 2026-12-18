import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompaniesController } from '~/src/modules/companies/companies.controller';
import { CompaniesService } from '~/src/modules/companies/companies.service';
import { Company } from '~/src/modules/companies/entities/company.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Company])],
  controllers: [CompaniesController],
  providers: [CompaniesService],
})
export class CompaniesModule {}
