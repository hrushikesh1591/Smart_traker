import React, { useState, useEffect } from 'react';
import { Transaction, AppView } from './types';
import { getTransactions, saveTransactions } from './services/storage';
import QuickAdd from './components/QuickAdd';
import StatsCards from './components/StatsCards';
import SpreadsheetView from './components/SpreadsheetView';
import Analytics from './components/Analytics';
import BudgetView from './components/BudgetView';
import { LayoutGrid, Table, PieChart, Coins, Target } from 'lucide-react';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentView, setCurrentView] = useState<AppView>(AppView.BUDGET);

  useEffect(() => {
    const loaded = getTransactions();
    // Sort by date descending
    setTransactions(loaded.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  }, []);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions(prev => {
      const updated = [newTransaction, ...prev];
      return updated.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  };

  const handleDeleteTransaction = (id: string) => {
    if (confirm('Delete this record?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-500 to-emerald-500 p-2 rounded-lg">
              <Coins className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              SmartSpend
            </h1>
          </div>
          
          <nav className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg border border-slate-700/50">
            <button 
              onClick={() => setCurrentView(AppView.DASHBOARD)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${currentView === AppView.DASHBOARD ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
             <button 
              onClick={() => setCurrentView(AppView.BUDGET)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${currentView === AppView.BUDGET ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            >
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Budget</span>
            </button>
            <button 
              onClick={() => setCurrentView(AppView.SPREADSHEET)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${currentView === AppView.SPREADSHEET ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            >
              <Table className="w-4 h-4" />
              <span className="hidden sm:inline">Log</span>
            </button>
            <button 
              onClick={() => setCurrentView(AppView.ANALYTICS)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${currentView === AppView.ANALYTICS ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            >
              <PieChart className="w-4 h-4" />
              <span className="hidden sm:inline">Insights</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <QuickAdd onAdd={handleAddTransaction} />

        {currentView === AppView.DASHBOARD && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <StatsCards transactions={transactions} />
            <div className="h-[600px]">
              <SpreadsheetView transactions={transactions} onDelete={handleDeleteTransaction} />
            </div>
          </div>
        )}

        {currentView === AppView.BUDGET && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <BudgetView transactions={transactions} />
          </div>
        )}

        {currentView === AppView.SPREADSHEET && (
           <div className="h-[calc(100vh-250px)] animate-in fade-in zoom-in-95 duration-300">
             <SpreadsheetView transactions={transactions} onDelete={handleDeleteTransaction} />
           </div>
        )}

        {currentView === AppView.ANALYTICS && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <Analytics transactions={transactions} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
