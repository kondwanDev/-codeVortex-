import { ApplicationsService } from './applications.service';
import { ApplicationStatus } from '../common/enums';

describe('ApplicationsService', () => {
  it('creates an application with pending status', () => {
    const service = new ApplicationsService();

    const application = service.create({
      customerId: 'customer-1',
      accountTypeId: 'account-type-1',
    });

    expect(application.status).toBe(ApplicationStatus.Pending);
    expect(application.customerId).toBe('customer-1');
  });

  it('approves an application and creates a bank account', () => {
    const service = new ApplicationsService();

    const application = service.create({
      customerId: 'customer-2',
      accountTypeId: 'account-type-2',
    });

    const approved = service.approve(application.id);

    expect(approved.status).toBe(ApplicationStatus.Approved);
    expect(service.getBankAccountByApplicationId(application.id)?.customerId).toBe('customer-2');
  });
});
