import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { TCompany } from '~/src/modules/companies/types/company.type';
import { User } from '~/src/modules/users/entities/user.entity';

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

  @Column({ type: 'varchar', length: 255, unique: true })
  nationalCode: string;

  @ManyToOne(() => User, (user) => user.companies, {
    onUpdate: 'RESTRICT',
    onDelete: 'SET NULL',
    lazy: true,
  })
  user: User;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
