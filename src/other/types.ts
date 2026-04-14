export const cropData = {
    id: "longCaynne",
    name: "Long Cayenne",
    income: {
      description: "Revenue",
      unit: "Kg",
      unitsPerHa: 1000,
      pricePerUnit: 85.00,
      totalRevenue: 85000.00,
    },
    variableCosts: [
      {
        name: "Plant Material",
        items: [{ description: "Seeds", unit: "Kg", quantity: 1000, costPerUnit: 3, total: 3000.00 }],
        subtotal: 3000.00,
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
          { description: "Transport (inputs & outputs)", unit: "Trip", quantity: 8, costPerUnit: 0, total: 0 },
          { description: "Packaging Material", unit: "Plastic", quantity: 400, costPerUnit: 0.5, total: 200 },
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

