import { Routes } from '@angular/router';
import { ProfitCalculationPageComponent } from './features/profit-calculation/components/profit-calculation-page/profit-calculation-page/profit-calculation-page.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo:'profit-calculation',
        pathMatch: 'full'
    },
    {
        path: 'profit-calculation',
        component: ProfitCalculationPageComponent
    }
];
