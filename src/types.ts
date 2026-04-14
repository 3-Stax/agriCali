export interface CostItem {
  description: string;
  unit: string;
  quantity: number;
  costPerUnit: number;
  total: number;
}

export interface CostCategory {
  name: string;
  items: CostItem[];
  subtotal: number;
}

export interface CropData {
  id: string;
  name: string;
  income: {
    description: string;
    unit: string;
    unitsPerHa: number;
    pricePerUnit: number;
    totalRevenue: number;
  };
  variableCosts: CostCategory[];
  fixedCosts: CostCategory[];
  summary: {
    totalVariableCosts: number;
    grossProfit: number;
    grossMargin: number;
    totalFixedCosts: number;
    totalCostOfProduction: number;
    producerLevy: number;
    netProfitBeforeTax: number;
    incomeTax: number;
    netProfit: number;
  };
}
