import { Module } from '@nestjs/common';
import { ApplicationsService } from '../applications/applications.service';
import { AccountsController } from './accounts.controller';

@Module({
  controllers: [AccountsController],
  providers: [ApplicationsService],
})
export class AccountsModule {}
