import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfitCalculationPageComponent } from './profit-calculation-page.component';

describe('ProfitCalculationPageComponent', () => {
  let component: ProfitCalculationPageComponent;
  let fixture: ComponentFixture<ProfitCalculationPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfitCalculationPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProfitCalculationPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
