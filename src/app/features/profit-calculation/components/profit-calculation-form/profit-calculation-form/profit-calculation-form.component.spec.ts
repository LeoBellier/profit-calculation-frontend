import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfitCalculationFormComponent } from './profit-calculation-form.component';

describe('ProfitCalculationFormComponent', () => {
  let component: ProfitCalculationFormComponent;
  let fixture: ComponentFixture<ProfitCalculationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfitCalculationFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProfitCalculationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
