import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Application } from '../../applications/entities/application.entity';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';

@Entity('customers')
export class Customer {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @OneToOne(
    () => User,
    {
      eager: true,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'user_id',
  })
  user!: User;

  @Column()
  fullName!: string;

  @Column()
  phoneNumber!: string;

  @Column({
    unique: true,
  })
  nationalId!: string;

  @Column()
  address!: string;

  @Column({
    type: 'date',
  })
  dateOfBirth!: Date;

  /**
   * One customer can submit many applications
   */
  @OneToMany(
    () => Application,
    application => application.customer,
  )
  applications!: Application[];

  /**
   * One customer can own many bank accounts
   */
  @OneToMany(
    () => BankAccount,
    bankAccount => bankAccount.customer,
  )
  bankAccounts!: BankAccount[];
}