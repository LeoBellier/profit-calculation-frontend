export type ProfitResultType = 'PROFIT' | 'LOSS' | 'BREAK_EVEN';
export interface ProfitCalculationResponse {
    calculationId: number;
    trackingNumber: string;
    customerName: string;
    totalIncome: number;
    totalCost: number;
    profitOrLoss: number;
    resultType: ProfitResultType;
    currency: string;
    calculatedAt: string;
}
