import { Component } from '@angular/core';
import { ProfitCalculationFormComponent } from "../../profit-calculation-form/profit-calculation-form/profit-calculation-form.component";
import { ProfitCalculationResultComponent } from "../../profit-calculation-result/profit-calculation-result/profit-calculation-result.component";
import { ProfitCalculationResponse } from '../../../models/profit-calculation-response';
import { ProfitCalculationApiService } from '../../../services/profit-calculation-api.service';
import { ProfitCalculationRequest } from '../../../models/profit-calculation-request';
import { ProfitResultType } from '../../../models/profit-calculation-response';

@Component({
  selector: 'app-profit-calculation-page',
  standalone: true,
  imports: [ProfitCalculationFormComponent, ProfitCalculationResultComponent],
  templateUrl: './profit-calculation-page.component.html',
  styleUrl: './profit-calculation-page.component.scss'
})
export class ProfitCalculationPageComponent {
  selectedShipmentId = '0001';
  loading = false;
  errorMessage: string | null = null;
  result: ProfitCalculationResponse | null = null;

  constructor(
    private readonly apiService: ProfitCalculationApiService
  ) { }

  onCalculate(request: ProfitCalculationRequest): void {
    this.loading = true;
    this.errorMessage = null;
    this.result = null;
    this.selectedShipmentId = request.trackingNumber;

  
    this.apiService.calculate(request).subscribe({
      next: response => {
        this.result = response;
        this.loading = false;
        console.log('Calculate profit for shipment:', this.result);
      },
      error: err => {
        this.errorMessage = err.error?.message || 'An error occurred while calculating profit.';
        this.loading = false;
      }
    });

    
  }
}
