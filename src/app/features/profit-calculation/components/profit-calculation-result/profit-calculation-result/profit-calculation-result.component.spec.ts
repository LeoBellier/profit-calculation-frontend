import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfitCalculationResultComponent } from './profit-calculation-result.component';

describe('ProfitCalculationResultComponent', () => {
  let component: ProfitCalculationResultComponent;
  let fixture: ComponentFixture<ProfitCalculationResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfitCalculationResultComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProfitCalculationResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
