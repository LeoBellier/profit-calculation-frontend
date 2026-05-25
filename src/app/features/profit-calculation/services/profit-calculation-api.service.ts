import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfitCalculationResponse } from '../models/profit-calculation-response';
import { ProfitCalculationRequest } from '../models/profit-calculation-request';

@Injectable({
  providedIn: 'root'
})
export class ProfitCalculationApiService {

  private readonly apiUrl = 'http://localhost:9000/api/profit-calculations';
  constructor(private readonly http: HttpClient) { }

  calculate(request: ProfitCalculationRequest): Observable<ProfitCalculationResponse>{
    return this.http.post<ProfitCalculationResponse>(this.apiUrl, request);
  }
}
