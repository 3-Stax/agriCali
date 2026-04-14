import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieChartIcon, 
  ChevronDown, 
  ChevronUp, 
  Layers,
  Briefcase,
  Truck,
  Sprout,
  Calculator,
  RotateCcw,
  Save,
  Edit3
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CROPS } from './constants';
import { CropData, CostCategory, CostItem } from './types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function App() {
  const [selectedCropId, setSelectedCropId] = useState<string>(CROPS[0].id);
  const [editableData, setEditableData] = useState<CropData>(JSON.parse(JSON.stringify(CROPS[0])));
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  // Sync state when selected crop changes
  useEffect(() => {
    const crop = CROPS.find(c => c.id === selectedCropId) || CROPS[0];
    setEditableData(JSON.parse(JSON.stringify(crop)));
  }, [selectedCropId]);

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryName]: !prev[categoryName]
    }));
  };

  const handleIncomeChange = (field: 'unitsPerHa' | 'pricePerUnit', value: number) => {
    setEditableData(prev => {
      const newData = { ...prev };
      newData.income[field] = value;
      newData.income.totalRevenue = newData.income.unitsPerHa * newData.income.pricePerUnit;
      return recalculate(newData);
    });
  };

  const handleCostChange = (
    type: 'variableCosts' | 'fixedCosts',
    categoryIdx: number,
    itemIdx: number,
    field: 'quantity' | 'costPerUnit',
    value: number
  ) => {
    setEditableData(prev => {
      const newData = { ...prev };
      const item = newData[type][categoryIdx].items[itemIdx];
      item[field] = value;
      item.total = item.quantity * item.costPerUnit;
      
      // Update category subtotal
      newData[type][categoryIdx].subtotal = newData[type][categoryIdx].items.reduce((sum, i) => sum + i.total, 0);
      
      return recalculate(newData);
    });
  };

  const recalculate = (data: CropData): CropData => {
    const totalVariableCosts = data.variableCosts.reduce((sum, cat) => sum + cat.subtotal, 0);
    const totalFixedCosts = data.fixedCosts.reduce((sum, cat) => sum + cat.subtotal, 0);
    const totalRevenue = data.income.totalRevenue;
    
    const grossProfit = totalRevenue - totalVariableCosts;
    const grossMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;
    const totalCostOfProduction = totalVariableCosts + totalFixedCosts;
    const producerLevy = totalRevenue * 0.014; // 1.4% levy as per data
    
    const netProfitBeforeTax = grossProfit - totalFixedCosts - producerLevy;
    const incomeTax = Math.max(0, netProfitBeforeTax * 0.30);
    const netProfit = netProfitBeforeTax - incomeTax;

    return {
      ...data,
      summary: {
        totalVariableCosts,
        grossProfit,
        grossMargin: Number(grossMargin.toFixed(2)),
        totalFixedCosts,
        totalCostOfProduction,
        producerLevy,
        netProfitBeforeTax,
        incomeTax,
        netProfit
      }
    };
  };

  const resetToDefaults = () => {
    const original = CROPS.find(c => c.id === selectedCropId) || CROPS[0];
    setEditableData(JSON.parse(JSON.stringify(original)));
  };

  const costDistributionData = useMemo(() => {
    const data = [
      ...editableData.variableCosts.map(cat => ({ name: cat.name, value: cat.subtotal })),
      ...editableData.fixedCosts.map(cat => ({ name: `Fixed: ${cat.name}`, value: cat.subtotal }))
    ].filter(d => d.value > 0);
    return data;
  }, [editableData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-NA', {
      style: 'currency',
      currency: 'NAD',
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
              <Calculator className="w-8 h-8 text-emerald-600" />
              AgriCost Calculator
            </h1>
            <p className="text-gray-500 mt-1">Interactive production costing & profit analysis</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
            <button 
              onClick={resetToDefaults}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Defaults
            </button>
            <div className="relative inline-block w-full md:w-64">
              <label htmlFor="crop-select" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                Select Crop Template
              </label>
              <select
                id="crop-select"
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer font-medium"
              >
                {CROPS.map(crop => (
                  <option key={crop.id} value={crop.id}>{crop.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </header>

        {/* Main Dashboard Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Summary Cards & Charts */}
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              <MetricCard 
                title="Total Revenue" 
                value={formatCurrency(editableData.income.totalRevenue)} 
                icon={<TrendingUp className="text-emerald-500" />}
                trend="Income per Hectare"
              />
              <MetricCard 
                title="Total Production Cost" 
                value={formatCurrency(editableData.summary.totalCostOfProduction)} 
                icon={<TrendingDown className="text-amber-500" />}
                trend="Variable + Fixed"
              />
              <MetricCard 
                title="Net Profit" 
                value={formatCurrency(editableData.summary.netProfit)} 
                icon={<DollarSign className="text-blue-500" />}
                highlight
                trend="After Tax & Levies"
              />
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-6 flex items-center gap-2">
                <PieChartIcon className="w-4 h-4" />
                Cost Distribution
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {costDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2 max-h-48 overflow-y-auto pr-2">
                {costDistributionData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span className="text-gray-600 truncate">{entry.name}</span>
                    </div>
                    <span className="font-medium shrink-0 ml-2">{formatCurrency(entry.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-8 space-y-6">
            {/* Income Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-emerald-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Income Settings
                </h2>
                <span className="text-emerald-700 font-bold">{formatCurrency(editableData.income.totalRevenue)}</span>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputItem 
                    label={`Units per Hectare (${editableData.income.unit})`} 
                    value={editableData.income.unitsPerHa}
                    onChange={(v) => handleIncomeChange('unitsPerHa', v)}
                  />
                  <InputItem 
                    label={`Price per Unit (${editableData.income.unit})`} 
                    value={editableData.income.pricePerUnit}
                    onChange={(v) => handleIncomeChange('pricePerUnit', v)}
                    isCurrency
                  />
                </div>
              </div>
            </section>

            {/* Variable Costs Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-amber-50 px-6 py-4 border-b border-amber-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                  <Layers className="w-5 h-5" />
                  Variable Costs Breakdown
                </h2>
                <span className="text-amber-700 font-bold">{formatCurrency(editableData.summary.totalVariableCosts)}</span>
              </div>
              <div className="divide-y divide-gray-100">
                {editableData.variableCosts.map((category, catIdx) => (
                  <CategoryAccordion 
                    key={category.name}
                    category={category}
                    isExpanded={expandedCategories[category.name]}
                    onToggle={() => toggleCategory(category.name)}
                    formatCurrency={formatCurrency}
                    onItemChange={(itemIdx, field, value) => handleCostChange('variableCosts', catIdx, itemIdx, field, value)}
                  />
                ))}
              </div>
            </section>

            {/* Fixed Costs Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-blue-50 px-6 py-4 border-b border-blue-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Fixed Costs Breakdown
                </h2>
                <span className="text-blue-700 font-bold">{formatCurrency(editableData.summary.totalFixedCosts)}</span>
              </div>
              <div className="divide-y divide-gray-100">
                {editableData.fixedCosts.map((category, catIdx) => (
                  <CategoryAccordion 
                    key={category.name}
                    category={category}
                    isExpanded={expandedCategories[category.name]}
                    onToggle={() => toggleCategory(category.name)}
                    formatCurrency={formatCurrency}
                    onItemChange={(itemIdx, field, value) => handleCostChange('fixedCosts', catIdx, itemIdx, field, value)}
                  />
                ))}
              </div>
            </section>

            {/* Final Summary Section */}
            <section className="bg-gray-900 text-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
                <Calculator className="w-6 h-6 text-emerald-400" />
                Live Profitability Analysis
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <SummaryRow label="Gross Profit" value={formatCurrency(editableData.summary.grossProfit)} />
                  <SummaryRow label="Gross Margin" value={`${editableData.summary.grossMargin}%`} />
                  <SummaryRow label="Producer Levy (1.4%)" value={formatCurrency(editableData.summary.producerLevy)} color="text-red-400" />
                  <div className="pt-4 border-t border-gray-800">
                    <SummaryRow label="Net Profit Before Tax" value={formatCurrency(editableData.summary.netProfitBeforeTax)} bold />
                  </div>
                </div>
                <div className="space-y-4">
                  <SummaryRow label="Income Tax (30%)" value={formatCurrency(editableData.summary.incomeTax)} color="text-red-400" />
                  <div className="pt-4 border-t border-emerald-500/30">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-400 font-bold text-lg">Estimated Net Profit</span>
                      <span className="text-3xl font-black text-white">{formatCurrency(editableData.summary.netProfit)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200">
          <p>© 2026 AgriCost Calculator • Dynamic Forecasting Tool</p>
        </footer>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend, highlight = false }: { title: string, value: string, icon: React.ReactNode, trend: string, highlight?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className={cn(
        "p-6 rounded-2xl border transition-all",
        highlight ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-200" : "bg-white border-gray-100 shadow-sm"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2 rounded-lg", highlight ? "bg-emerald-500" : "bg-gray-50")}>
          {icon}
        </div>
        <span className={cn("text-xs font-bold uppercase tracking-widest", highlight ? "text-emerald-200" : "text-gray-400")}>
          {trend}
        </span>
      </div>
      <h3 className={cn("text-sm font-medium mb-1", highlight ? "text-emerald-100" : "text-gray-500")}>{title}</h3>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
    </motion.div>
  );
}

function InputItem({ label, value, onChange, isCurrency = false }: { label: string, value: number, onChange: (v: number) => void, isCurrency?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">{label}</label>
      <div className="relative">
        {isCurrency && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>}
        <input 
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className={cn(
            "w-full bg-gray-50 border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium",
            isCurrency ? "pl-7 pr-3" : "px-3"
          )}
        />
      </div>
    </div>
  );
}

function CategoryAccordion({ 
  category, 
  isExpanded, 
  onToggle, 
  formatCurrency,
  onItemChange
}: { 
  category: CostCategory, 
  isExpanded: boolean, 
  onToggle: () => void, 
  formatCurrency: (v: number) => string,
  onItemChange: (idx: number, field: 'quantity' | 'costPerUnit', value: number) => void
}) {
  return (
    <div className="group">
      <button 
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-white transition-colors">
            {category.name.includes('Labour') ? <Briefcase className="w-4 h-4" /> : 
             category.name.includes('Transport') ? <Truck className="w-4 h-4" /> :
             category.name.includes('Plant') ? <Sprout className="w-4 h-4" /> :
             <Layers className="w-4 h-4" />}
          </div>
          <span className="font-semibold text-gray-700">{category.name}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-bold text-gray-900">{formatCurrency(category.subtotal)}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gray-50/50"
          >
            <div className="px-6 pb-6 pt-2">
              <div className="space-y-4">
                {category.items.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border-b border-gray-100 pb-4 last:border-0">
                    <div className="md:col-span-5">
                      <span className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Description</span>
                      <span className="text-sm text-gray-700 font-medium">{item.description}</span>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Qty ({item.unit})</label>
                      <input 
                        type="number"
                        value={item.quantity}
                        onChange={(e) => onItemChange(idx, 'quantity', parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Cost/Unit</label>
                      <input 
                        type="number"
                        value={item.costPerUnit}
                        onChange={(e) => onItemChange(idx, 'costPerUnit', parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                    <div className="md:col-span-3 text-right">
                      <span className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Subtotal</span>
                      <span className="text-sm font-bold text-gray-900">{formatCurrency(item.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SummaryRow({ label, value, color = "text-gray-300", bold = false }: { label: string, value: string, color?: string, bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-sm", bold ? "font-bold text-white" : "text-gray-400")}>{label}</span>
      <span className={cn("font-mono", bold ? "text-xl font-bold text-white" : color)}>{value}</span>
    </div>
  );
}

function DetailItem({ label, value, className }: { label: string, value: string, className?: string }) {
  return (
    <div className={className}>
      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">{label}</span>
      <span className="text-lg font-medium text-gray-900">{value}</span>
    </div>
  );
}
