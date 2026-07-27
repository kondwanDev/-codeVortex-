import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Application } from '../../applications/entities/application.entity';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @OneToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column()
  fullName!: string;

  @Column()
  phoneNumber!: string;

  @Column({ unique: true })
  nationalId!: string;

  @Column()
  address!: string;

  @Column({ type: 'date' })
  dateOfBirth!: Date;

  @OneToMany(() => Application, (application) => application.customer)
  applications!: Application[];

  @OneToMany(() => BankAccount, (bankAccount) => bankAccount.customer)
  bankAccounts!: BankAccount[];
}