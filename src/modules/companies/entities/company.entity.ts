import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { TCompany } from '~/src/modules/companies/types/company.type';

@Entity()
export class Company implements TCompany {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 20 })
  companyName: string;

  @Column({ type: 'varchar', length: 255 })
  companyEmail: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  companyPhoneNumber: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
