import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CompanySchema = z.object({
  id: z.uuid(),
  companyName: z.string().min(3).max(20).meta({
    example: 'My Company',
  }),
  companyEmail: z.string().email().meta({
    example: 'mycompany@example.com',
    description: 'Company Email Address',
  }),
  companyPhoneNumber: z.string().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

const CreateCompanySchema = CompanySchema.pick({
  companyName: true,
  companyEmail: true,
  companyPhoneNumber: true,
});

// DTOs
export class CreateCompanyDto extends createZodDto(CreateCompanySchema) {}
