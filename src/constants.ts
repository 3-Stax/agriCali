import { CropData } from "./types";

export const CROPS: CropData[] = [
  {
    id: "garlic",
    name: "Garlic",
    income: {
      description: "Revenue",
      unit: "Kg",
      unitsPerHa: 10000,
      pricePerUnit: 20.00,
      totalRevenue: 200000.00,
    },
    variableCosts: [
      {
        name: "Plant Material",
        items: [{ description: "Seeds", unit: "Kg", quantity: 100000, costPerUnit: 0.10, total: 10000.00 }],
        subtotal: 10000.00,
      },
      {
        name: "Labour",
        items: [
          { description: "Planting & Transplanting", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Fertilizer Application", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Weeding", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Irrigation & Spraying", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Harvesting & Packaging", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
        ],
        subtotal: 1800.00,
      },
      {
        name: "Transport & Telephone",
        items: [
          { description: "Transport (inputs & outputs)", unit: "Trip", quantity: 9, costPerUnit: 600, total: 5400 },
          { description: "Packaging Material", unit: "Plastic", quantity: 12000, costPerUnit: 0.5, total: 6000 },
          { description: "Telephone", unit: "Month", quantity: 6, costPerUnit: 240, total: 1440 },
        ],
        subtotal: 12840.00,
      },
    ],
    fixedCosts: [
      {
        name: "Costs",
        items: [
          { description: "Salaries", unit: "Month", quantity: 6, costPerUnit: 1500, total: 9000 },
          { description: "Depreciation", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Land Lease", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Miscellaneous", unit: "Times", quantity: 6, costPerUnit: 250, total: 1500 },
        ],
        subtotal: 16500.00,
      },
    ],
    summary: {
      totalVariableCosts: 24640.00,
      grossProfit: 175360.00,
      grossMargin: 87.68,
      totalFixedCosts: 16500.00,
      totalCostOfProduction: 41140.00,
      producerLevy: 2800.00,
      netProfitBeforeTax: 156060.00,
      incomeTax: 46818.00,
      netProfit: 109242.00,
    },
  },
  {
    id: "peppers",
    name: "Peppers",
    income: {
      description: "Revenue",
      unit: "Kg",
      unitsPerHa: 20000,
      pricePerUnit: 15.00,
      totalRevenue: 300000.00,
    },
    variableCosts: [
      {
        name: "Plant Material",
        items: [{ description: "Seeds", unit: "Kg", quantity: 5000, costPerUnit: 1.5, total: 7500.00 }],
        subtotal: 7500.00,
      },
      {
        name: "Labour",
        items: [
          { description: "Planting & Transplanting", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Fertilizer Application", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Weeding", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Irrigation & Spraying", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Harvesting & Packaging", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
        ],
        subtotal: 1800.00,
      },
      {
        name: "Transport & Telephone",
        items: [
          { description: "Transport (inputs & outputs)", unit: "Trip", quantity: 9, costPerUnit: 600, total: 5400 },
          { description: "Packaging Material", unit: "Plastic", quantity: 12000, costPerUnit: 0.5, total: 6000 },
          { description: "Telephone", unit: "Month", quantity: 6, costPerUnit: 240, total: 1440 },
        ],
        subtotal: 12840.00,
      },
    ],
    fixedCosts: [
      {
        name: "Costs",
        items: [
          { description: "Salaries", unit: "Month", quantity: 6, costPerUnit: 1500, total: 9000 },
          { description: "Depreciation", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Land Lease", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Miscellaneous", unit: "Times", quantity: 6, costPerUnit: 250, total: 1500 },
        ],
        subtotal: 16500.00,
      },
    ],
    summary: {
      totalVariableCosts: 22140.00,
      grossProfit: 277860.00,
      grossMargin: 92.62,
      totalFixedCosts: 16500.00,
      totalCostOfProduction: 38640.00,
      producerLevy: 4200.00,
      netProfitBeforeTax: 257160.00,
      incomeTax: 77148.00,
      netProfit: 180012.00,
    },
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    income: {
      description: "Revenue",
      unit: "Kg",
      unitsPerHa: 35000,
      pricePerUnit: 6.00,
      totalRevenue: 210000.00,
    },
    variableCosts: [
      {
        name: "Plant Material",
        items: [{ description: "Seeds", unit: "Kg", quantity: 5000, costPerUnit: 1.5, total: 7500.00 }],
        subtotal: 7500.00,
      },
      {
        name: "Labour",
        items: [
          { description: "Planting & Transplanting", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Fertilizer Application", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Weeding", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Irrigation & Spraying", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Harvesting & Packaging", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
        ],
        subtotal: 1800.00,
      },
      {
        name: "Transport & Telephone",
        items: [
          { description: "Transport (inputs & outputs)", unit: "Trip", quantity: 9, costPerUnit: 600, total: 5400 },
          { description: "Packaging Material", unit: "Plastic", quantity: 12000, costPerUnit: 0.5, total: 6000 },
          { description: "Telephone", unit: "Month", quantity: 6, costPerUnit: 240, total: 1440 },
        ],
        subtotal: 12840.00,
      },
    ],
    fixedCosts: [
      {
        name: "Costs",
        items: [
          { description: "Salaries", unit: "Month", quantity: 6, costPerUnit: 1500, total: 9000 },
          { description: "Depreciation", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Land Lease", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Miscellaneous", unit: "Times", quantity: 6, costPerUnit: 250, total: 1500 },
        ],
        subtotal: 16500.00,
      },
    ],
    summary: {
      totalVariableCosts: 22140.00,
      grossProfit: 187860.00,
      grossMargin: 89.46,
      totalFixedCosts: 16500.00,
      totalCostOfProduction: 38640.00,
      producerLevy: 2940.00,
      netProfitBeforeTax: 168420.00,
      incomeTax: 50526.00,
      netProfit: 117894.00,
    },
  },
  {
    id: "habaneros",
    name: "Habaneros",
    income: {
      description: "Revenue",
      unit: "Kg",
      unitsPerHa: 400,
      pricePerUnit: 150.00,
      totalRevenue: 60000.00,
    },
    variableCosts: [
      {
        name: "Plant Material",
        items: [{ description: "Seeds", unit: "Kg", quantity: 200, costPerUnit: 9, total: 1800.00 }],
        subtotal: 1800.00,
      },
      {
        name: "Labour",
        items: [
          { description: "Planting & Transplanting", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Fertilizer Application", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Weeding", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Irrigation & Spraying", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
          { description: "Harvesting & Packaging", unit: "Man/Day", quantity: 3, costPerUnit: 120, total: 360 },
        ],
        subtotal: 1800.00,
      },
      {
        name: "Transport & Telephone",
        items: [
          { description: "Transport (inputs & outputs)", unit: "Trip", quantity: 3, costPerUnit: 0, total: 0 },
          { description: "Packaging Material", unit: "Plastic", quantity: 2000, costPerUnit: 0.5, total: 1000 },
          { description: "Telephone", unit: "Month", quantity: 6, costPerUnit: 240, total: 1440 },
        ],
        subtotal: 2440.00,
      },
    ],
    fixedCosts: [
      {
        name: "Costs",
        items: [
          { description: "Salaries", unit: "Month", quantity: 6, costPerUnit: 1500, total: 9000 },
          { description: "Depreciation", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Land Lease", unit: "Month", quantity: 6, costPerUnit: 500, total: 3000 },
          { description: "Miscellaneous", unit: "Times", quantity: 6, costPerUnit: 250, total: 1500 },
        ],
        subtotal: 16500.00,
      },
    ],
    summary: {
      totalVariableCosts: 6040.00,
      grossProfit: 53960.00,
      grossMargin: 89.93,
      totalFixedCosts: 16500.00,
      totalCostOfProduction: 22540.00,
      producerLevy: 840.00,
      netProfitBeforeTax: 36620.00,
      incomeTax: 10986.00,
      netProfit: 25634.00,
    },
  },
];
