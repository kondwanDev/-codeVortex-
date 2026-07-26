import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum Role {
  CUSTOMER = 'customer',
  BANK_OFFICER = 'bank_officer',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id! : string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.CUSTOMER,
  })
  role!: Role;

  @CreateDateColumn()
  createdAt!: Date;
}