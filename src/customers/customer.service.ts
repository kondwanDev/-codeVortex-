import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async createProfile(userId: string, dto: CreateProfileDto) {
    const existing = await this.customerRepository.findOne({
      where: { userId },
    });
    if (existing) {
      throw new ConflictException('Profile already exists for this user');
    }

    const customer = this.customerRepository.create({
      userId,
      ...dto,
    });

    return this.customerRepository.save(customer);
  }

  async getProfile(userId: string) {
    const customer = await this.customerRepository.findOne({
      where: { userId },
    });
    if (!customer) {
      throw new NotFoundException('Profile not found');
    }
    return customer;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const customer = await this.customerRepository.findOne({
      where: { userId },
    });
    if (!customer) {
      throw new NotFoundException('Profile not found');
    }

    Object.assign(customer, dto);
    return this.customerRepository.save(customer);
  }
}