import React from 'react';
import { Transaction } from '../types';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';

interface StatsCardsProps {
  transactions: Transaction[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ transactions }) => {
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM

  const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth));

  const totalIncome = monthlyTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = monthlyTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalInvested = monthlyTransactions
    .filter(t => t.type === 'investment')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense - totalInvested;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700/50">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium">Monthly Income</p>
            <h3 className="text-2xl font-bold text-white mt-1">₹{totalIncome.toLocaleString()}</h3>
          </div>
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700/50">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium">Monthly Expenses</p>
            <h3 className="text-2xl font-bold text-white mt-1">₹{totalExpense.toLocaleString()}</h3>
          </div>
          <div className="p-2 bg-rose-500/10 rounded-lg">
            <TrendingDown className="w-5 h-5 text-rose-400" />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700/50">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium">Invested</p>
            <h3 className="text-2xl font-bold text-white mt-1">₹{totalInvested.toLocaleString()}</h3>
          </div>
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <PiggyBank className="w-5 h-5 text-blue-400" />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700/50">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium">Net Flow</p>
            <h3 className={`text-2xl font-bold mt-1 ${balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {balance >= 0 ? '+' : ''}₹{balance.toLocaleString()}
            </h3>
          </div>
          <div className="p-2 bg-slate-700/30 rounded-lg">
            <Wallet className="w-5 h-5 text-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;