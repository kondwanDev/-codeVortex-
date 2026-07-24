import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CustomersModule } from './customers/customers.module';
import { ApplicationsModule } from './applications/applications.module';
import { DocumentsModule } from './documents/documents.module';
import { AccountsModule } from './accounts/accounts.module';

@Module({
  imports: [AuthModule, CustomersModule, ApplicationsModule, DocumentsModule, AccountsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
