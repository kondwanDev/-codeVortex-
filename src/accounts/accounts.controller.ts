import { Controller, Get, Param } from '@nestjs/common';
import { ApplicationsService } from '../applications/applications.service';

@Controller('accounts')
export class AccountsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get(':id')
  getAccount(@Param('id') id: string) {
    return this.applicationsService.getBankAccountByApplicationId(id);
  }
}
