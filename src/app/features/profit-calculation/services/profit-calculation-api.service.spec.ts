import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ProfitCalculationApiService } from './profit-calculation-api.service';
import { ProfitCalculationRequest } from '../models/profit-calculation-request';
import { ProfitCalculationResponse } from '../models/profit-calculation-response';

describe('ProfitCalculationApiService', () => {
  let service: ProfitCalculationApiService;
  let httpTestingController: HttpTestingController;

  const apiUrl = 'http://localhost:9000/api/profit-calculations';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProfitCalculationApiService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(ProfitCalculationApiService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should send a POST request to calculate profit', () => {
    const request: ProfitCalculationRequest = {
      trackingNumber: 'SHP-001',
      income: 230.5,
      cost: 200,
      additionalCost: 0
    };

    const response: ProfitCalculationResponse = {
      calculationId: 1,
      trackingNumber: 'SHP-001',
      customer: 'Acme Corporation',
      totalIncome: 230.5,
      totalCost: 200,
      profitOrLoss: 30.5,
      resultType: 'PROFIT',
      currency: 'EUR',
      calculatedAt: '2026-05-25T10:30:00'
    };

    service.calculate(request).subscribe(result => {
      expect(result).toEqual(response);
    });

    const httpRequest = httpTestingController.expectOne(apiUrl);

    expect(httpRequest.request.method).toBe('POST');
    expect(httpRequest.request.body).toEqual(request);

    httpRequest.flush(response);
  });
});