// @Third Party
import { z } from 'zod';

// @Schema
import { CompanySchema } from '~/src/modules/companies/dto/company.dto';

export type TCompany = z.infer<typeof CompanySchema>;
