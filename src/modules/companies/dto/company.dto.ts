import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CompanySchema = z.object({
  id: z.uuid(),
  name: z.string().min(3).max(20).meta({
    example: 'My Company',
  }),
  email: z.email().meta({
    example: 'mycompany@example.com',
    description: 'Company Email Address',
  }),
  phoneNumber: z.string().max(20).nullable().optional(),
  nationalCode: z.string().max(255),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateCompanySchema = CompanySchema.pick({
  name: true,
  email: true,
  phoneNumber: true,
  nationalCode: true,
});

export const UpdateCompanySchema = CompanySchema.pick({
  name: true,
  email: true,
  phoneNumber: true,
});

// DTOs
export class CreateCompanyDto extends createZodDto(CreateCompanySchema) {}

export class UpdateCompanyDto extends createZodDto(UpdateCompanySchema) {}
