import { Body, Controller, Get, Headers, Patch } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { UpdateCustomerProfileDto } from './dtos/update-customer-profile.dto';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get('profile')
  getProfile(@Headers('x-user-id') userId?: string) {
    const resolvedUserId = userId ?? 'default-customer';
    return this.customersService.getProfile(resolvedUserId) ?? {
      userId: resolvedUserId,
      fullName: '',
      phoneNumber: '',
      nationalId: '',
      address: '',
      dateOfBirth: '',
    };
  }

  @Patch('profile')
  updateProfile(
    @Headers('x-user-id') userId: string | undefined,
    @Body() profile: UpdateCustomerProfileDto,
  ) {
    const resolvedUserId = userId ?? 'default-customer';
    return this.customersService.upsertProfile(resolvedUserId, profile);
  }
}
