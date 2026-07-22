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
  Sparkles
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
import { CropData, CostCategory } from './types';

// Asset import (adjust path if your file is located elsewhere in src/)
import namagriLogo from './assets/namagrilogo.jpg';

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
    const producerLevy = totalRevenue * 0.014; // 1.4% levy
    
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
    return [
      ...editableData.variableCosts.map(cat => ({ name: cat.name, value: cat.subtotal })),
      ...editableData.fixedCosts.map(cat => ({ name: `Fixed: ${cat.name}`, value: cat.subtotal }))
    ].filter(d => d.value > 0);
  }, [editableData]);

 const formatCurrency = (value: number) => {
  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);

  return `N$ ${formattedNumber}`;
};

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 font-sans antialiased pb-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        
        {/* Header & Logo */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <img 
              src={namagriLogo} 
              alt="NamAgri Logo" 
              className="h-12 w-auto object-contain rounded-xl border border-slate-100 shadow-xs"
            />
            
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  AgriCost <span className="text-emerald-600">Calculator</span>
                </h1>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Sparkles className="w-2.5 h-2.5" /> Pro
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                Dynamic Agricultural Costing & Forecasting
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button 
              onClick={resetToDefaults}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-xl transition-all active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              Reset Defaults
            </button>

            <div className="relative w-full sm:w-64">
              <select
                id="crop-select"
                aria-label="Select Crop Template"
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer shadow-inner"
              >
                {CROPS.map(crop => (
                  <option key={crop.id} value={crop.id}>{crop.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </header>

        {/* Main Dashboard Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Metrics & Chart */}
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              <MetricCard 
                title="Total Revenue" 
                value={formatCurrency(editableData.income.totalRevenue)} 
                icon={<TrendingUp className="w-5 h-5 text-emerald-600" />}
                badge="Revenue / Ha"
                badgeStyle="bg-emerald-50 text-emerald-700"
              />
              <MetricCard 
                title="Total Production Cost" 
                value={formatCurrency(editableData.summary.totalCostOfProduction)} 
                icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
                badge="Variable + Fixed"
                badgeStyle="bg-amber-50 text-amber-700"
              />
              <MetricCard 
                title="Net Profit" 
                value={formatCurrency(editableData.summary.netProfit)} 
                icon={<DollarSign className="w-5 h-5 text-emerald-100" />}
                highlight
                badge="After Tax & Levies"
                badgeStyle="bg-emerald-500/30 text-emerald-100"
              />
            </div>

            {/* Cost Breakdown Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <PieChartIcon className="w-4 h-4 text-emerald-600" />
                  Cost Distribution
                </h3>
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {costDistributionData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: '1px solid #e2e8f0', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)',
                        backgroundColor: '#ffffff' 
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2.5 max-h-48 overflow-y-auto pr-1 text-xs">
                {costDistributionData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between text-slate-600">
                    <div className="flex items-center gap-2 truncate pr-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span className="truncate">{entry.name}</span>
                    </div>
                    <span className="font-semibold text-slate-900 shrink-0">{formatCurrency(entry.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editable Inputs & Calculations */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Income Configuration */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent px-6 py-4 border-b border-emerald-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  Income Configuration
                </h2>
                <span className="text-emerald-700 font-extrabold text-lg">{formatCurrency(editableData.income.totalRevenue)}</span>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputItem 
                    label={`Yield per Hectare (${editableData.income.unit})`} 
                    value={editableData.income.unitsPerHa}
                    onChange={(v) => handleIncomeChange('unitsPerHa', v)}
                  />
                  <InputItem 
                    label={`Market Price per Unit (${editableData.income.unit})`} 
                    value={editableData.income.pricePerUnit}
                    onChange={(v) => handleIncomeChange('pricePerUnit', v)}
                    isCurrency
                  />
                </div>
              </div>
            </section>

            {/* Variable Costs Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent px-6 py-4 border-b border-amber-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-amber-950 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-600" />
                  Variable Costs Breakdown
                </h2>
                <span className="text-amber-800 font-extrabold text-lg">{formatCurrency(editableData.summary.totalVariableCosts)}</span>
              </div>
              <div className="divide-y divide-slate-100">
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
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent px-6 py-4 border-b border-blue-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-blue-950 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Fixed Costs Breakdown
                </h2>
                <span className="text-blue-800 font-extrabold text-lg">{formatCurrency(editableData.summary.totalFixedCosts)}</span>
              </div>
              <div className="divide-y divide-slate-100">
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

            {/* Final Profitability Card */}
            <section className="bg-slate-900 text-white rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-400" />
                Live Profitability Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-3.5">
                  <SummaryRow label="Gross Profit" value={formatCurrency(editableData.summary.grossProfit)} />
                  <SummaryRow label="Gross Margin" value={`${editableData.summary.grossMargin}%`} />
                  <SummaryRow label="Producer Levy (1.4%)" value={formatCurrency(editableData.summary.producerLevy)} color="text-amber-400" />
                  <div className="pt-3 border-t border-slate-800">
                    <SummaryRow label="Net Profit Before Tax" value={formatCurrency(editableData.summary.netProfitBeforeTax)} bold />
                  </div>
                </div>
                <div className="space-y-3.5">
                  <SummaryRow label="Income Tax (30%)" value={formatCurrency(editableData.summary.incomeTax)} color="text-red-400" />
                  <div className="pt-3 border-t border-emerald-500/30">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-emerald-400 font-bold text-sm">Estimated Net Profit</span>
                      <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">{formatCurrency(editableData.summary.netProfit)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </main>

        <footer className="text-center text-slate-400 text-xs py-6 border-t border-slate-200/80">
          <p>© {new Date().getFullYear()} AgriCost Calculator • Dynamic Costing Tool</p>
        </footer>
      </div>
    </div>
  );
}

// Subcomponents

function MetricCard({ 
  title, 
  value, 
  icon, 
  badge, 
  badgeStyle,
  highlight = false 
}: { 
  title: string, 
  value: string, 
  icon: React.ReactNode, 
  badge: string, 
  badgeStyle?: string,
  highlight?: boolean 
}) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className={cn(
        "p-5 rounded-2xl border transition-all shadow-sm",
        highlight 
          ? "bg-gradient-to-br from-emerald-600 to-teal-700 border-emerald-500 text-white shadow-emerald-500/10" 
          : "bg-white border-slate-200/80 text-slate-900"
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={cn("p-2 rounded-xl", highlight ? "bg-emerald-500/20" : "bg-slate-100")}>
          {icon}
        </div>
        <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", badgeStyle)}>
          {badge}
        </span>
      </div>
      <h3 className={cn("text-xs font-semibold mb-1", highlight ? "text-emerald-100" : "text-slate-500")}>{title}</h3>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
    </motion.div>
  );
}

function InputItem({ label, value, onChange, isCurrency = false }: { label: string, value: number, onChange: (v: number) => void, isCurrency?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-2">{label}</label>
      <div className="relative">
        {isCurrency && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">N$</span>}
        <input 
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className={cn(
            "w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all",
            isCurrency ? "pl-9 pr-3" : "px-3.5"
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
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50/80 transition-colors text-left cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-white group-hover:shadow-xs transition-all">
            {category.name.includes('Labour') ? <Briefcase className="w-4 h-4" /> : 
             category.name.includes('Transport') ? <Truck className="w-4 h-4" /> :
             category.name.includes('Plant') ? <Sprout className="w-4 h-4" /> :
             <Layers className="w-4 h-4" />}
          </div>
          <span className="font-semibold text-sm text-slate-800">{category.name}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-bold text-sm text-slate-900">{formatCurrency(category.subtotal)}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-slate-50/60 border-t border-slate-100"
          >
            <div className="px-6 py-4 space-y-3">
              {category.items.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-white p-3 rounded-xl border border-slate-200/60 shadow-2xs">
                  <div className="sm:col-span-5">
                    <span className="block text-[10px] font-bold uppercase text-slate-400">Description</span>
                    <span className="text-xs font-semibold text-slate-700">{item.description}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-slate-400">Qty ({item.unit})</label>
                    <input 
                      type="number"
                      value={item.quantity}
                      onChange={(e) => onItemChange(idx, 'quantity', parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800 focus:bg-white focus:ring-1 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-slate-400">Cost/Unit</label>
                    <input 
                      type="number"
                      value={item.costPerUnit}
                      onChange={(e) => onItemChange(idx, 'costPerUnit', parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800 focus:bg-white focus:ring-1 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3 text-right">
                    <span className="block text-[10px] font-bold uppercase text-slate-400">Subtotal</span>
                    <span className="text-xs font-bold text-slate-900">{formatCurrency(item.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SummaryRow({ label, value, color = "text-slate-300", bold = false }: { label: string, value: string, color?: string, bold?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={bold ? "font-bold text-white" : "text-slate-400"}>{label}</span>
      <span className={cn("font-mono", bold ? "text-lg font-bold text-white" : color)}>{value}</span>
    </div>
  );
}