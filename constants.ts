import { BudgetPlan, TransactionType } from './types';

export const CATEGORIES = [
  'Food & Dining', 'Groceries', 'Transportation', 'Housing', 'Utilities',
  'Entertainment', 'Health & Fitness', 'Shopping', 'Travel', 'Education',
  'Investments', 'Income', 'Other'
];

export const TYPE_COLORS: Record<TransactionType, string> = {
  expense: 'text-rose-400',
  income: 'text-emerald-400',
  investment: 'text-blue-400',
};

export const TYPE_BG_COLORS: Record<TransactionType, string> = {
  expense: 'bg-rose-500/10 border-rose-500/20',
  income: 'bg-emerald-500/10 border-emerald-500/20',
  investment: 'bg-blue-500/10 border-blue-500/20',
};

export const BUDGET_PLAN: BudgetPlan = {
  income: [
    { category: 'Salary', heli: 120000, hrushi: 117000 },
  ],
  expenses: [
    { category: 'Surat Home expenses', heli: 25000, hrushi: 0 },
    { category: 'Rent (LB)', heli: 20000, hrushi: 0 },
    { category: 'Personal Exp', heli: 5000, hrushi: 5000 },
    { category: 'Udhna home expenses', heli: 0, hrushi: 10000 },
    { category: 'Ahmedabad Rent LB wifi', heli: 0, hrushi: 20000 },
    { category: 'Travel', heli: 0, hrushi: 10000 },
    { category: 'EMI (Car loan)', heli: 0, hrushi: 20000 },
    { category: 'Car fuel', heli: 6000, hrushi: 0 },
    { category: 'Yearly expenses', heli: 0, hrushi: 14000 },
    { category: 'Dhriti fix needs', heli: 7000, hrushi: 0 },
    { category: 'Dhriti expenses', heli: 8000, hrushi: 0 },
    { category: 'Professional Exp', heli: 5000, hrushi: 5000 },
    { category: 'Minimum acc balance', heli: 5000, hrushi: 5000 },
    { category: 'Trip Fund', heli: 0, hrushi: 6000 },
  ],
  investments: [
    { category: 'SIP + PPF', heli: 5000, hrushi: 6000 },
    { category: 'New SIP', heli: 5000, hrushi: 0 },
    { category: 'Joint', heli: 10000, hrushi: 0 }, // Assuming Joint is Heli's contribution
    { category: 'Dhriti SSY', heli: 8000, hrushi: 0 },
    { category: 'Dhriti SIP', heli: 0, hrushi: 6000 },
  ],
};
