// @Third Party
import { z } from 'zod';

// @Schema
import {
  CompanySchema,
  CreateCompanySchema,
  UpdateCompanySchema,
} from '~/src/modules/companies/dto/company.dto';

export type TCompany = z.infer<typeof CompanySchema>;

export type TCreateCompany = z.infer<typeof CreateCompanySchema>;

export type TUpdateCompany = z.infer<typeof UpdateCompanySchema>;
