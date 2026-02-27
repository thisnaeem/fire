'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Flame, 
  Calculator, 
  PieChart, 
  Zap, 
  Target, 
  ArrowRight,
  Info,
  Trophy,
  Star,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  Pie,
  PieChart as RePieChart
} from 'recharts';
import { cn, formatCurrency, formatCompact } from '@/lib/utils';

// --- Types ---

type CalculatorType = 'SIP' | 'FIRE' | 'COMPOUND' | 'INFLATION' | 'EMI' | 'GOAL';

interface CalcProps {
  currency: string;
  system: 'western' | 'southAsian';
}

interface CalcResult {
  year: number;
  balance: number;
  invested: number;
  interest: number;
}

// --- Components ---

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white rounded-3xl p-5 md:p-6 shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/50", className)}>
    {children}
  </div>
);

const InputGroup = ({ label, value, onChange, min, max, step, prefix, suffix, help, currency, system }: any) => (
  <div className="group space-y-3">
    <div className="flex justify-between items-center">
      <label className="text-sm font-bold text-slate-600 flex items-center gap-1.5">
        {label}
        {help && <Info size={14} className="text-slate-400 cursor-help hover:text-indigo-500 transition-colors" />}
      </label>
      <div className="flex items-center gap-2">
        <input 
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-24 text-right text-sm font-bold text-indigo-600 bg-indigo-50/50 px-2 py-1 rounded-lg border border-transparent focus:border-indigo-200 focus:outline-none transition-all"
        />
        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">
          {suffix || (prefix === '$' ? currency : '')}
        </span>
      </div>
    </div>
    <div className="relative pt-1">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
      <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        <span>{prefix}{formatCompact(min, system)}{suffix}</span>
        <span>{prefix}{formatCompact(max, system)}{suffix}</span>
      </div>
    </div>
  </div>
);

// --- Calculator Logic ---

const SIPCalculator = ({ currency, system }: CalcProps) => {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const data = useMemo(() => {
    const results: CalcResult[] = [];
    let balance = 0;
    let totalInvested = 0;
    const monthlyRate = rate / 100 / 12;

    for (let i = 1; i <= years; i++) {
      for (let m = 0; m < 12; m++) {
        balance = (balance + monthly) * (1 + monthlyRate);
        totalInvested += monthly;
      }
      results.push({
        year: i,
        balance: Math.round(balance),
        invested: totalInvested,
        interest: Math.round(balance - totalInvested)
      });
    }
    return results;
  }, [monthly, rate, years]);

  const final = data[data.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
      <div className="lg:col-span-5 space-y-6 md:space-y-8">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-indigo-600" />
            SIP Parameters
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Monthly Investment" 
              value={monthly} 
              onChange={setMonthly} 
              min={1000} 
              max={1000000} 
              step={1000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Expected Return Rate" 
              value={rate} 
              onChange={setRate} 
              min={1} 
              max={30} 
              step={0.5} 
              suffix="%"
              system={system}
            />
            <InputGroup 
              label="Time Period" 
              value={years} 
              onChange={setYears} 
              min={1} 
              max={40} 
              step={1} 
              suffix=" Years"
              system={system}
            />
          </div>
        </Card>

        <Card className="bg-indigo-600 text-white border-none relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 opacity-80">
              <Star size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Wealth Estimate</span>
            </div>
              <p className="text-4xl font-black">
                {formatCurrency(final.balance, currency, system)}
              </p>
              <p className="text-sm opacity-90 leading-relaxed">
                In {years} years, your total wealth will grow to {formatCurrency(final.balance, currency, system)} with a total investment of {formatCurrency(final.invested, currency, system)}.
              </p>
              <div className="pt-4 flex gap-3">
                <div className="flex-1 bg-white/10 backdrop-blur-md p-3 rounded-2xl">
                  <p className="text-[10px] uppercase opacity-70 font-bold">Wealth Gained</p>
                  <p className="text-lg font-bold">{formatCurrency(final.interest, currency, system)}</p>
                </div>
              <div className="flex-1 bg-white/10 backdrop-blur-md p-3 rounded-2xl">
                <p className="text-[10px] uppercase opacity-70 font-bold">Growth</p>
                <p className="text-lg font-bold">+{Math.round((final.interest / final.invested) * 100)}%</p>
              </div>
            </div>
          </div>
          <TrendingUp className="absolute -right-8 -bottom-8 text-white/10" size={180} />
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-6 md:space-y-8">
        <Card className="h-[350px] md:h-[450px]">
          <h3 className="text-lg font-bold mb-4">Growth Projection</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} tickFormatter={(v) => formatCompact(v, system)} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any) => [formatCurrency(Number(value), currency, system), 'Total Value']}
              />
              <Area type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              <Area type="monotone" dataKey="invested" stroke="#94a3b8" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

const FIRECalculator = ({ currency, system }: CalcProps) => {
  const [expenses, setExpenses] = useState(100000);
  const [withdrawalRate, setWithdrawalRate] = useState(4);
  const [currentSavings, setCurrentSavings] = useState(500000);
  const [monthlySavings, setMonthlySavings] = useState(50000);
  const [expectedReturn, setExpectedReturn] = useState(7);

  const fireNumber = useMemo(() => expenses * 12 / (withdrawalRate / 100), [expenses, withdrawalRate]);
  
  const yearsToFire = useMemo(() => {
    let balance = currentSavings;
    let years = 0;
    const rate = expectedReturn / 100;
    
    if (balance >= fireNumber) return 0;
    
    while (balance < fireNumber && years < 100) {
      balance = (balance + monthlySavings * 12) * (1 + rate);
      years++;
    }
    return years;
  }, [currentSavings, monthlySavings, expectedReturn, fireNumber]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-6">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Flame className="text-orange-500" />
            FIRE Parameters
          </h3>
          <div className="space-y-6">
            <InputGroup 
              label="Monthly Expenses" 
              value={expenses} 
              onChange={setExpenses} 
              min={10000} 
              max={1000000} 
              step={5000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Withdrawal Rate" 
              value={withdrawalRate} 
              onChange={setWithdrawalRate} 
              min={2} 
              max={6} 
              step={0.1} 
              suffix="%"
              help="The percentage of your portfolio you plan to withdraw annually in retirement. 4% is standard."
              system={system}
            />
            <InputGroup 
              label="Current Savings" 
              value={currentSavings} 
              onChange={setCurrentSavings} 
              min={0} 
              max={10000000} 
              step={50000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Monthly Savings" 
              value={monthlySavings} 
              onChange={setMonthlySavings} 
              min={0} 
              max={500000} 
              step={5000} 
              prefix=""
              currency={currency}
              system={system}
            />
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-orange-500 text-white border-none overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-[10px] uppercase font-bold opacity-80 tracking-widest mb-1">Your FIRE Number</p>
              <p className="text-4xl font-black mb-2">{formatCurrency(fireNumber, currency, system)}</p>
              <p className="text-xs opacity-90">The total amount you need to retire comfortably based on your expenses.</p>
            </div>
            <Flame className="absolute -right-4 -bottom-4 text-white/10" size={120} />
          </Card>

          <Card className="bg-emerald-500 text-white border-none overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-[10px] uppercase font-bold opacity-80 tracking-widest mb-1">Time to Freedom</p>
              <p className="text-4xl font-black mb-2">{yearsToFire} Years</p>
              <p className="text-xs opacity-90">Estimated time remaining until you reach your financial independence goal.</p>
            </div>
            <Trophy className="absolute -right-4 -bottom-4 text-white/10" size={120} />
          </Card>
        </div>

        <Card className="flex-1">
          <h3 className="text-lg font-bold mb-6">Retirement Breakdown</h3>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={[
                      { name: 'Current', value: currentSavings },
                      { name: 'Remaining', value: Math.max(0, fireNumber - currentSavings) }
                    ]}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                  <Tooltip formatter={(v: any) => formatCurrency(Number(v), currency, system)} />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Progress</span>
                <span className="text-sm font-bold text-emerald-600">{Math.min(100, Math.round((currentSavings / fireNumber) * 100))}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (currentSavings / fireNumber) * 100)}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
              <p className="text-xs text-slate-400 italic">
                &quot;Financial independence is the ability to live from the income of your own personal resources.&quot;
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const CompoundCalculator = ({ currency, system }: CalcProps) => {
  const [principal, setPrincipal] = useState(100000);
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);

  const data = useMemo(() => {
    const results: CalcResult[] = [];
    let balance = principal;
    let totalInvested = principal;
    const monthlyRate = rate / 100 / 12;

    for (let i = 1; i <= years; i++) {
      for (let m = 0; m < 12; m++) {
        balance = (balance + monthly) * (1 + monthlyRate);
        totalInvested += monthly;
      }
      results.push({
        year: i,
        balance: Math.round(balance),
        invested: totalInvested,
        interest: Math.round(balance - totalInvested)
      });
    }
    return results;
  }, [principal, monthly, rate, years]);

  const final = data[data.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-8">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calculator className="text-violet-600" />
            Compound Parameters
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Initial Principal" 
              value={principal} 
              onChange={setPrincipal} 
              min={0} 
              max={10000000} 
              step={10000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Monthly Contribution" 
              value={monthly} 
              onChange={setMonthly} 
              min={0} 
              max={500000} 
              step={5000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Annual Interest Rate" 
              value={rate} 
              onChange={setRate} 
              min={1} 
              max={20} 
              step={0.5} 
              suffix="%"
              system={system}
            />
            <InputGroup 
              label="Years to Grow" 
              value={years} 
              onChange={setYears} 
              min={1} 
              max={50} 
              step={1} 
              suffix=" Years"
              system={system}
            />
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-8">
        <Card className="bg-violet-600 text-white border-none">
          <div className="space-y-4">
            <p className="text-[10px] uppercase font-bold opacity-70 tracking-widest">Future Value</p>
            <p className="text-4xl font-black">{formatCurrency(final.balance, currency, system)}</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-[10px] uppercase opacity-70 font-bold">Total Contributions</p>
                <p className="text-xl font-bold">{formatCurrency(final.invested, currency, system)}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-[10px] uppercase opacity-70 font-bold">Total Interest</p>
                <p className="text-xl font-bold">{formatCurrency(final.interest, currency, system)}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="h-[300px]">
          <h3 className="text-lg font-bold mb-4">Wealth Accumulation</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => formatCompact(v, system)} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v), currency, system)} />
              <Area type="monotone" dataKey="balance" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

const InflationCalculator = ({ currency, system }: CalcProps) => {
  const [amount, setAmount] = useState(10000);
  const [inflationRate, setInflationRate] = useState(8);
  const [years, setYears] = useState(10);

  const data = useMemo(() => {
    const results = [];
    for (let i = 0; i <= years; i++) {
      const purchasingPower = amount / Math.pow(1 + inflationRate / 100, i);
      const futureCost = amount * Math.pow(1 + inflationRate / 100, i);
      results.push({
        year: i,
        power: Math.round(purchasingPower),
        cost: Math.round(futureCost)
      });
    }
    return results;
  }, [amount, inflationRate, years]);

  const final = data[data.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-8">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="text-yellow-500" />
            Inflation Parameters
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Current Amount / Cost" 
              value={amount} 
              onChange={setAmount} 
              min={1000} 
              max={10000000} 
              step={1000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Inflation Rate" 
              value={inflationRate} 
              onChange={setInflationRate} 
              min={1} 
              max={25} 
              step={0.1} 
              suffix="%"
              system={system}
            />
            <InputGroup 
              label="Time Horizon" 
              value={years} 
              onChange={setYears} 
              min={1} 
              max={50} 
              step={1} 
              suffix=" Years"
              system={system}
            />
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-yellow-500 text-white border-none">
            <p className="text-[10px] uppercase font-bold opacity-80 tracking-widest mb-1">Future Cost</p>
            <p className="text-3xl font-black mb-2">{formatCurrency(final.cost, currency, system)}</p>
            <p className="text-xs opacity-90 leading-relaxed">
              What costs {formatCurrency(amount, currency, system)} today will cost {formatCurrency(final.cost, currency, system)} in {years} years.
            </p>
          </Card>
          <Card className="bg-slate-800 text-white border-none">
            <p className="text-[10px] uppercase font-bold opacity-80 tracking-widest mb-1">Purchasing Power</p>
            <p className="text-3xl font-black mb-2">{formatCurrency(final.power, currency, system)}</p>
            <p className="text-xs opacity-90 leading-relaxed">
              {formatCurrency(amount, currency, system)} in {years} years will have the buying power of {formatCurrency(final.power, currency, system)} today.
            </p>
          </Card>
        </div>

        <Card className="h-[300px]">
          <h3 className="text-lg font-bold mb-4">Value Erosion Over Time</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => formatCompact(v, system)} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v), currency, system)} />
              <Area type="monotone" dataKey="power" name="Purchasing Power" stroke="#eab308" fill="#eab308" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

const EMICalculator = ({ currency, system }: CalcProps) => {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenure, setTenure] = useState(20);

  const emiData = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    const emi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - loanAmount;

    return {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      interestPercent: Math.round((totalInterest / totalPayment) * 100)
    };
  }, [loanAmount, interestRate, tenure]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-8">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calculator className="text-rose-600" />
            Loan Parameters
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Loan Amount" 
              value={loanAmount} 
              onChange={setLoanAmount} 
              min={100000} 
              max={50000000} 
              step={100000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Interest Rate (p.a)" 
              value={interestRate} 
              onChange={setInterestRate} 
              min={1} 
              max={25} 
              step={0.1} 
              suffix="%"
              system={system}
            />
            <InputGroup 
              label="Tenure (Years)" 
              value={tenure} 
              onChange={setTenure} 
              min={1} 
              max={30} 
              step={1} 
              suffix=" Years"
              system={system}
            />
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-rose-600 text-white border-none">
            <p className="text-[10px] uppercase font-bold opacity-70 tracking-widest mb-1">Monthly EMI</p>
            <p className="text-4xl font-black mb-2">{formatCurrency(emiData.emi, currency, system)}</p>
            <p className="text-xs opacity-90">Your estimated monthly repayment amount.</p>
          </Card>
          <Card className="bg-slate-800 text-white border-none">
            <p className="text-[10px] uppercase font-bold opacity-70 tracking-widest mb-1">Total Interest</p>
            <p className="text-3xl font-black mb-2">{formatCurrency(emiData.totalInterest, currency, system)}</p>
            <p className="text-xs opacity-90">Total interest payable over the loan tenure.</p>
          </Card>
        </div>

        <Card>
          <h3 className="text-lg font-bold mb-6">Payment Breakdown</h3>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                <RePieChart margin={{ bottom: 20 }}>
                  <Pie
                    data={[
                      { name: 'Principal', value: loanAmount },
                      { name: 'Interest', value: emiData.totalInterest }
                    ]}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#e11d48" />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                  <Tooltip formatter={(v: any) => formatCurrency(Number(v), currency, system)} />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Interest Ratio</span>
                <span className="text-sm font-bold text-rose-600">{emiData.interestPercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${emiData.interestPercent}%` }}
                  className="h-full bg-rose-600"
                />
              </div>
              <p className="text-xs text-slate-500">
                Total repayment: <span className="font-bold text-slate-900">{formatCurrency(emiData.totalPayment, currency, system)}</span>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const GoalCalculator = ({ currency, system }: CalcProps) => {
  const [targetAmount, setTargetAmount] = useState(5000000);
  const [years, setYears] = useState(10);
  const [expectedReturn, setExpectedReturn] = useState(12);

  const monthlyRequired = useMemo(() => {
    const r = expectedReturn / 12 / 100;
    const n = years * 12;
    const monthly = (targetAmount * r) / (Math.pow(1 + r, n) - 1);
    return Math.round(monthly);
  }, [targetAmount, years, expectedReturn]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-8">
        <Card>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Target className="text-emerald-600" />
            Goal Parameters
          </h3>
          <div className="space-y-8">
            <InputGroup 
              label="Target Amount" 
              value={targetAmount} 
              onChange={setTargetAmount} 
              min={100000} 
              max={100000000} 
              step={100000} 
              prefix=""
              currency={currency}
              system={system}
            />
            <InputGroup 
              label="Expected Return Rate" 
              value={expectedReturn} 
              onChange={setExpectedReturn} 
              min={1} 
              max={30} 
              step={0.5} 
              suffix="%"
              system={system}
            />
            <InputGroup 
              label="Time Horizon" 
              value={years} 
              onChange={setYears} 
              min={1} 
              max={40} 
              step={1} 
              suffix=" Years"
              system={system}
            />
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <Card className="bg-emerald-600 text-white border-none relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <p className="text-[10px] uppercase font-bold opacity-70 tracking-widest">Monthly Investment Required</p>
            <p className="text-5xl font-black">{formatCurrency(monthlyRequired, currency, system)}</p>
            <p className="text-sm opacity-90 leading-relaxed max-w-md">
              To reach your goal of {formatCurrency(targetAmount, currency, system)} in {years} years, you need to invest {formatCurrency(monthlyRequired, currency, system)} every month.
            </p>
          </div>
          <Target className="absolute -right-8 -bottom-8 text-white/10" size={200} />
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Total Invested</p>
              <p className="text-lg font-bold text-slate-800">{formatCurrency(monthlyRequired * years * 12, currency, system)}</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
              <PieChart size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Wealth Gained</p>
              <p className="text-lg font-bold text-slate-800">{formatCurrency(targetAmount - (monthlyRequired * years * 12), currency, system)}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// --- Main Page ---

export default function FireApp() {
  const [activeTab, setActiveTab] = useState<CalculatorType>('SIP');
  const [currency, setCurrency] = useState('PKR');
  const [system, setSystem] = useState<'western' | 'southAsian'>('southAsian');

  const tabs: { id: CalculatorType; label: string; icon: any; color: string }[] = [
    { id: 'SIP', label: 'SIP Growth', icon: TrendingUp, color: 'bg-indigo-500' },
    { id: 'FIRE', label: 'FIRE Path', icon: Flame, color: 'bg-orange-500' },
    { id: 'COMPOUND', label: 'Compound', icon: Calculator, color: 'bg-violet-500' },
    { id: 'INFLATION', label: 'Inflation', icon: Zap, color: 'bg-yellow-500' },
    { id: 'EMI', label: 'Loan EMI', icon: Calculator, color: 'bg-rose-500' },
    { id: 'GOAL', label: 'Goal Planner', icon: Target, color: 'bg-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-2"
            >
              <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
                <Flame size={28} />
              </div>
              <h1 className="text-4xl font-black tracking-tight">IGNITE</h1>
            </motion.div>
            <p className="text-slate-500 font-medium">Master your financial destiny with precision tools.</p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
              {['PKR', 'USD', 'INR', 'GBP', 'EUR'].map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-black transition-all",
                    currency === c 
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" 
                      : "text-slate-400 hover:bg-slate-50"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
              <button
                onClick={() => setSystem('southAsian')}
                className={cn(
                  "flex-1 px-4 py-2 rounded-xl text-[10px] font-black transition-all",
                  system === 'southAsian' 
                    ? "bg-slate-800 text-white shadow-md" 
                    : "text-slate-400 hover:bg-slate-50"
                )}
              >
                LAKH/CRORE
              </button>
              <button
                onClick={() => setSystem('western')}
                className={cn(
                  "flex-1 px-4 py-2 rounded-xl text-[10px] font-black transition-all",
                  system === 'western' 
                    ? "bg-slate-800 text-white shadow-md" 
                    : "text-slate-400 hover:bg-slate-50"
                )}
              >
                MILLIONS
              </button>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-5 py-3 rounded-2xl font-bold transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-white text-slate-900 shadow-lg shadow-slate-200/50 scale-105" 
                  : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-lg transition-colors",
                activeTab === tab.id ? tab.color + " text-white" : "bg-slate-100"
              )}>
                <tab.icon size={16} />
              </div>
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Content */}
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'SIP' && <SIPCalculator currency={currency} system={system} />}
              {activeTab === 'FIRE' && <FIRECalculator currency={currency} system={system} />}
              {activeTab === 'COMPOUND' && <CompoundCalculator currency={currency} system={system} />}
              {activeTab === 'INFLATION' && <InflationCalculator currency={currency} system={system} />}
              {activeTab === 'EMI' && <EMICalculator currency={currency} system={system} />}
              {activeTab === 'GOAL' && <GoalCalculator currency={currency} system={system} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
