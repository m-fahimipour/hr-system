import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { PermittedRoles } from '~/src/decorators/roles.decorator';
import { CompaniesService } from '~/src/modules/companies/companies.service';
import {
  CreateCompanyDto,
  UpdateCompanyDto,
} from '~/src/modules/companies/dto/company.dto';
import { UserRoleSchema } from '~/src/modules/users/dto/user.dto';
import { TUser } from '~/src/modules/users/types/user.type';

@Controller('companies')
@PermittedRoles(UserRoleSchema.enum.MANAGER)
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Get('')
  async findAll() {
    return await this.companiesService.findAll();
  }

  @Post()
  async create(@Body() createCompany: CreateCompanyDto, @Req() req: Request) {
    return await this.companiesService.create(createCompany, req.user as TUser);
  }

  @Patch(':companyId')
  async update(
    @Param('companyId') companyId: string,
    @Body() updateCompany: UpdateCompanyDto,
  ) {
    return await this.companiesService.update(companyId, updateCompany);
  }

  @Delete(':companyId')
  async delete(@Param('companyId') companyId: string) {
    return await this.companiesService.delete(companyId);
  }
}
