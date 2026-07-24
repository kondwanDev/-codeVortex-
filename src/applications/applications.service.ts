import { Injectable } from '@nestjs/common';
import { ApplicationStatus, BankAccountStatus } from '../common/enums';

export interface CreateApplicationDto {
  customerId: string;
  accountTypeId: string;
}

export interface ApplicationRecord {
  id: string;
  customerId: string;
  accountTypeId: string;
  status: ApplicationStatus;
  submittedAt: string;
}

export interface BankAccountRecord {
  id: string;
  customerId: string;
  accountTypeId: string;
  accountNumber: string;
  status: BankAccountStatus;
  createdAt: string;
  applicationId?: string;
}

@Injectable()
export class ApplicationsService {
  private readonly applications = new Map<string, ApplicationRecord>();
  private readonly bankAccounts = new Map<string, BankAccountRecord>();

  create(dto: CreateApplicationDto): ApplicationRecord {
    const application: ApplicationRecord = {
      id: `app-${Date.now()}`,
      customerId: dto.customerId,
      accountTypeId: dto.accountTypeId,
      status: ApplicationStatus.Pending,
      submittedAt: new Date().toISOString(),
    };

    this.applications.set(application.id, application);
    return application;
  }

  list(): ApplicationRecord[] {
    return Array.from(this.applications.values());
  }

  getById(id: string): ApplicationRecord | undefined {
    return this.applications.get(id);
  }

  listPending(): ApplicationRecord[] {
    return this.list().filter((application) => application.status === ApplicationStatus.Pending);
  }

  approve(id: string): ApplicationRecord {
    const application = this.applications.get(id);
    if (!application) {
      throw new Error('Application not found');
    }

    application.status = ApplicationStatus.Approved;
    this.bankAccounts.set(application.id, {
      id: `acct-${Date.now()}`,
      customerId: application.customerId,
      accountTypeId: application.accountTypeId,
      accountNumber: `100${Date.now().toString().slice(-6)}`,
      status: BankAccountStatus.Active,
      createdAt: new Date().toISOString(),
      applicationId: application.id,
    });

    return application;
  }

  reject(id: string): ApplicationRecord {
    const application = this.applications.get(id);
    if (!application) {
      throw new Error('Application not found');
    }

    application.status = ApplicationStatus.Rejected;
    return application;
  }

  getBankAccountByApplicationId(applicationId: string): BankAccountRecord | undefined {
    return this.bankAccounts.get(applicationId);
  }
}
