import { TestBed } from '@angular/core/testing';

import { ProfitCalculationApiService } from './profit-calculation-api.service';

describe('ProfitCalculationApiService', () => {
  let service: ProfitCalculationApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfitCalculationApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
