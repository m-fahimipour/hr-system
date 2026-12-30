import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const idSchema = z.uuid({ version: 'v4' });

export class GlobalIdDto extends createZodDto(idSchema) {}
