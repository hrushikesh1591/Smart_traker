import React from 'react';
import { Transaction } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { TYPE_COLORS } from '../constants';

interface AnalyticsProps {
  transactions: Transaction[];
}

const Analytics: React.FC<AnalyticsProps> = ({ transactions }) => {
  // Aggregate expenses by category
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  // Aggregate by month for the last 6 months
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    return d.toISOString().slice(0, 7); // YYYY-MM
  });

  const barData = months.map(month => {
    const monthTrans = transactions.filter(t => t.date.startsWith(month));
    return {
      name: month,
      income: monthTrans.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
      expense: monthTrans.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
      investment: monthTrans.filter(t => t.type === 'investment').reduce((sum, t) => sum + t.amount, 0),
    };
  });

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[500px]">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col">
        <h3 className="text-white font-semibold mb-4">Expenses by Category</h3>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#1e293b" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                itemStyle={{ color: '#f8fafc' }}
                formatter={(value: number) => `₹${value.toFixed(2)}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {pieData.map((entry, index) => (
                <div key={entry.name} className="flex items-center text-xs text-slate-300">
                    <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: COLORS[index % COLORS.length]}}></span>
                    {entry.name}
                </div>
            ))}
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col">
        <h3 className="text-white font-semibold mb-4">Cash Flow (6 Months)</h3>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 12}} />
              <YAxis stroke="#64748b" tick={{fontSize: 12}} tickFormatter={(val) => `₹${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                cursor={{ fill: '#334155', opacity: 0.2 }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px'}} />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="investment" name="Investment" fill="#3b82f6" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;