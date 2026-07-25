import { Test, TestingModule } from '@nestjs/testing';
import { AccoutTypeService } from './accout_type.service';

describe('AccoutTypeService', () => {
  let service: AccoutTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AccoutTypeService],
    }).compile();

    service = module.get<AccoutTypeService>(AccoutTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
