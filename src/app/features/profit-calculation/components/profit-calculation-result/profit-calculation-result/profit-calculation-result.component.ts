import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfitCalculationResponse } from '../../../models/profit-calculation-response';

@Component({
  selector: 'app-profit-calculation-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profit-calculation-result.component.html',
  styleUrl: './profit-calculation-result.component.scss'
})
export class ProfitCalculationResultComponent {
  @Input({ required: true })
  result!: ProfitCalculationResponse;
}
