import React from 'react';
import { Transaction, BudgetItem } from '../types';
import { BUDGET_PLAN } from '../constants';

interface BudgetViewProps {
  transactions: Transaction[];
}

const BudgetSection: React.FC<{
  title: string;
  items: BudgetItem[];
  transactions: Transaction[];
  type: 'income' | 'expense' | 'investment';
}> = ({ title, items, transactions, type }) => {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth) && t.type === type);

  const getActuals = (category: string) => {
    const categoryTransactions = monthlyTransactions.filter(t => t.category.toLowerCase() === category.toLowerCase());
    return {
      heli: categoryTransactions.filter(t => t.owner === 'Heli').reduce((sum, t) => sum + t.amount, 0),
      hrushi: categoryTransactions.filter(t => t.owner === 'Hrushi').reduce((sum, t) => sum + t.amount, 0),
      joint: categoryTransactions.filter(t => t.owner === 'Joint').reduce((sum, t) => sum + t.amount, 0),
    };
  };

  const totals = items.reduce((acc, item) => ({
    heli: acc.heli + item.heli,
    hrushi: acc.hrushi + item.hrushi
  }), { heli: 0, hrushi: 0 });

  const actualTotals = {
    heli: monthlyTransactions.filter(t => t.owner === 'Heli').reduce((s, t) => s + t.amount, 0),
    hrushi: monthlyTransactions.filter(t => t.owner === 'Hrushi').reduce((s, t) => s + t.amount, 0)
  };

  const ProgressBar: React.FC<{ actual: number; planned: number }> = ({ actual, planned }) => {
    const percentage = planned > 0 ? Math.min((actual / planned) * 100, 100) : 0;
    const color = percentage > 90 ? 'bg-rose-500' : percentage > 70 ? 'bg-amber-500' : 'bg-emerald-500';
    return (
      <div className="w-full bg-slate-700 rounded-full h-1.5">
        <div className={color} style={{ width: `${percentage}%`, height: '100%', borderRadius: 'inherit' }}></div>
      </div>
    );
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 mb-8">
      <h2 className="text-xl font-bold p-4 border-b border-slate-700 text-white">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-300 uppercase bg-slate-900/50">
            <tr>
              <th className="px-6 py-3 w-1/3">Category</th>
              <th className="px-6 py-3 text-center">Heli</th>
              <th className="px-6 py-3 text-center">Hrushi</th>
              <th className="px-6 py-3 text-center">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const actuals = getActuals(item.category);
              const totalActual = actuals.heli + actuals.hrushi + actuals.joint;
              const totalPlanned = item.heli + item.hrushi;
              return (
                <tr key={item.category} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="px-6 py-4 font-medium text-slate-200">{item.category}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-mono">{actuals.heli.toLocaleString()} / <span className="text-slate-500">{item.heli.toLocaleString()}</span></div>
                    <ProgressBar actual={actuals.heli} planned={item.heli} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-mono">{actuals.hrushi.toLocaleString()} / <span className="text-slate-500">{item.hrushi.toLocaleString()}</span></div>
                    <ProgressBar actual={actuals.hrushi} planned={item.hrushi} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-mono">{totalActual.toLocaleString()} / <span className="text-slate-500">{totalPlanned.toLocaleString()}</span></div>
                    <ProgressBar actual={totalActual} planned={totalPlanned} />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="font-bold text-white bg-slate-900/50">
            <tr>
              <td className="px-6 py-3">Total</td>
              <td className="px-6 py-3 text-center font-mono">{actualTotals.heli.toLocaleString()} / <span className="text-slate-400">{totals.heli.toLocaleString()}</span></td>
              <td className="px-6 py-3 text-center font-mono">{actualTotals.hrushi.toLocaleString()} / <span className="text-slate-400">{totals.hrushi.toLocaleString()}</span></td>
              <td className="px-6 py-3 text-center font-mono">{(actualTotals.heli + actualTotals.hrushi).toLocaleString()} / <span className="text-slate-400">{(totals.heli + totals.hrushi).toLocaleString()}</span></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

const BudgetSummary: React.FC<{ transactions: Transaction[] }> = ({ transactions }) => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth));
    
    const plannedIncome = BUDGET_PLAN.income.reduce((s, i) => s + i.heli + i.hrushi, 0);
    const plannedExpenses = BUDGET_PLAN.expenses.reduce((s, i) => s + i.heli + i.hrushi, 0);
    const plannedInvestments = BUDGET_PLAN.investments.reduce((s, i) => s + i.heli + i.hrushi, 0);
    const plannedLeftover = plannedIncome - plannedExpenses - plannedInvestments;

    const actualIncome = monthlyTransactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount, 0);
    const actualExpenses = monthlyTransactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount, 0);
    const actualInvestments = monthlyTransactions.filter(t=>t.type==='investment').reduce((s,t)=>s+t.amount, 0);
    const actualLeftover = actualIncome - actualExpenses - actualInvestments;

    return (
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 mb-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Monthly Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <p className="text-slate-400 text-sm">Income</p>
                    <p className="text-xl font-bold text-emerald-400">{actualIncome.toLocaleString()} / {plannedIncome.toLocaleString()}</p>
                </div>
                 <div>
                    <p className="text-slate-400 text-sm">Expenses</p>
                    <p className="text-xl font-bold text-rose-400">{actualExpenses.toLocaleString()} / {plannedExpenses.toLocaleString()}</p>
                </div>
                 <div>
                    <p className="text-slate-400 text-sm">Investments</p>
                    <p className="text-xl font-bold text-blue-400">{actualInvestments.toLocaleString()} / {plannedInvestments.toLocaleString()}</p>
                </div>
                 <div>
                    <p className="text-slate-400 text-sm">Leftover</p>
                    <p className="text-xl font-bold text-white">{actualLeftover.toLocaleString()} / {plannedLeftover.toLocaleString()}</p>
                </div>
            </div>
        </div>
    )
}


const BudgetView: React.FC<BudgetViewProps> = ({ transactions }) => {
  return (
    <div>
      <BudgetSummary transactions={transactions}/>
      <BudgetSection title="Salaries" items={BUDGET_PLAN.income} transactions={transactions} type="income" />
      <BudgetSection title="Expenses" items={BUDGET_PLAN.expenses} transactions={transactions} type="expense" />
      <BudgetSection title="Savings & Investment" items={BUDGET_PLAN.investments} transactions={transactions} type="investment" />
    </div>
  );
};

export default BudgetView;
