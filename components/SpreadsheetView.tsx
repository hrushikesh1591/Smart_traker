import React from 'react';
import { Transaction } from '../types';
import { TYPE_BG_COLORS, TYPE_COLORS } from '../constants';
import { Trash2, Edit2, Calendar, Download } from 'lucide-react';
import { exportToCSV } from '../services/storage';

interface SpreadsheetViewProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const SpreadsheetView: React.FC<SpreadsheetViewProps> = ({ transactions, onDelete }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-400" />
          Transaction Log
        </h2>
        <button 
          onClick={() => exportToCSV(transactions)}
          className="flex items-center gap-2 text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-md transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>
      
      <div className="overflow-auto flex-1">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-900/50 text-slate-200 font-medium sticky top-0 z-10">
            <tr>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">Owner</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Amount</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
                  No transactions yet. Use the Quick Add bar above.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-700/30 transition-colors group">
                  <td className="px-6 py-3 font-mono text-xs">{t.date}</td>
                  <td className="px-6 py-3 font-medium text-slate-200">{t.description}</td>
                  <td className="px-6 py-3">{t.owner || 'N/A'}</td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-700 text-slate-300">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${TYPE_BG_COLORS[t.type]} ${TYPE_COLORS[t.type]}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                     <span className={`text-xs ${t.status === 'planned' ? 'text-amber-400 italic' : 'text-slate-400'}`}>
                       {t.status}
                     </span>
                  </td>
                  <td className={`px-6 py-3 text-right font-mono font-medium ${TYPE_COLORS[t.type]}`}>
                    {t.type === 'expense' ? '-' : '+'}₹{t.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="text-slate-500 hover:text-rose-400 p-1.5 rounded-md hover:bg-slate-700 transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SpreadsheetView;