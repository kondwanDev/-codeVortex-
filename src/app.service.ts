import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Online Bank Account Opening System API Prototype';
  }
}
