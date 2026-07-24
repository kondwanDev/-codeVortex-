import { Injectable } from '@nestjs/common';
import { CustomerProfileDto } from './dtos/customer-profile.dto';
import { UpdateCustomerProfileDto } from './dtos/update-customer-profile.dto';

@Injectable()
export class CustomersService {
  private readonly profiles = new Map<string, CustomerProfileDto>();

  getProfile(userId: string): CustomerProfileDto | undefined {
    return this.profiles.get(userId);
  }

  upsertProfile(userId: string, profile: UpdateCustomerProfileDto): CustomerProfileDto {
    const current = this.profiles.get(userId) ?? {
      userId,
      fullName: '',
      phoneNumber: '',
      nationalId: '',
      address: '',
      dateOfBirth: '',
    };

    const updated: CustomerProfileDto = {
      ...current,
      ...profile,
      userId,
    };

    this.profiles.set(userId, updated);
    return updated;
  }
}
