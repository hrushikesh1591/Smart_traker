import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { parseTransactionText } from '../services/gemini';
import { Transaction } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface QuickAddProps {
  onAdd: (transaction: Transaction) => void;
}

const QuickAdd: React.FC<QuickAddProps> = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await parseTransactionText(input);
      if (result) {
        const newTransaction: Transaction = {
          id: crypto.randomUUID(),
          ...result,
        };
        onAdd(newTransaction);
        setInput('');
      } else {
        setError('Could not understand. Try "Lunch 150"');
      }
    } catch (err) {
      setError('AI service unavailable. check API Key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <form onSubmit={handleSubmit} className="relative flex items-center bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden">
          <div className="pl-4 text-slate-400">
            {loading ? <Loader2 className="animate-spin w-5 h-5 text-blue-400" /> : <Sparkles className="w-5 h-5 text-blue-400" />}
          </div>
          <input
            type="text"
            className="w-full bg-transparent border-none text-white px-4 py-4 focus:ring-0 placeholder-slate-500 text-lg"
            placeholder="Describe transaction: 'Heli's personal expense 5000'"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="mr-2 p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
      {error && <p className="text-rose-400 text-sm mt-2 ml-1">{error}</p>}
      <p className="text-slate-500 text-xs mt-2 ml-1">
        Powered by Gemini. Try natural language like "Hrushi's travel 10000 last week".
      </p>
    </div>
  );
};

export default QuickAdd;
