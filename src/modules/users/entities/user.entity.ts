// @TypeORM
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

// @Schema
import { UserRoleSchema } from '~/src/modules/users/dto/user.dto';

// @Third-Party
import * as bcrypt from 'bcryptjs';

// @Types
import type { TUserRole, TUser } from '~/src/modules/users/types/user.type';
import { Session } from '~/src/modules/sessions/entities/sessions.entity';
import { Company } from '~/src/modules/companies/entities/company.entity';

@Entity()
export class User implements TUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 100,
  })
  fullname: string;

  @Column({
    unique: true,
    type: 'varchar',
    length: 255,
  })
  email: string;

  @Column({ unique: true, type: 'varchar', length: 255 })
  phoneNumber: string;

  @Column({
    type: 'varchar',
    length: 255,
    select: false,
  })
  hashPassword: string;

  // this is not column, it is used for generating passwordHash
  password?: string;

  @Column({
    type: 'enum',
    enum: UserRoleSchema.enum,
    default: UserRoleSchema.enum.HR_ADMIN,
  })
  role: TUserRole;

  @OneToMany(() => Session, (session) => session.user)
  sessions: Session[];

  @OneToMany(() => Company, (company) => company.user)
  companies: Company[];

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  async setHashPassword() {
    if (!this.password) {
      return;
    }

    this.hashPassword = await bcrypt.hash(this.password, 12);

    this.password = undefined;
  }
}
