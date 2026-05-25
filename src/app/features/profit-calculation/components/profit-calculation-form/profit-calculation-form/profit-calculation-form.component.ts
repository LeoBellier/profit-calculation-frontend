import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProfitCalculationRequest } from '../../../models/profit-calculation-request';


@Component({
  selector: 'app-profit-calculation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profit-calculation-form.component.html',
  styleUrl: './profit-calculation-form.component.scss'
})
export class ProfitCalculationFormComponent {
  @Input() loading = false;

  @Output() calculate = new EventEmitter<ProfitCalculationRequest>();

  form = this.fb.nonNullable.group({
    trackingNumber: ['SHP-001', [Validators.required]],
    income: [230.5],
    cost: [200],
    additionalCost: [0]
  });

  constructor(private readonly fb: FormBuilder) { }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.getRawValue();

    this.calculate.emit({
      trackingNumber: formValue.trackingNumber,
      income: formValue.income,
      cost: formValue.cost,
      additionalCost: formValue.additionalCost
    });
  }
}