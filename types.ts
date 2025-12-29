export type TransactionType = 'expense' | 'income' | 'investment';
export type TransactionStatus = 'completed' | 'planned';
export type TransactionOwner = 'Heli' | 'Hrushi' | 'Joint';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  currency: string;
  category: string;
  date: string; // ISO date string YYYY-MM-DD
  type: TransactionType;
  status: TransactionStatus;
  owner?: TransactionOwner;
  notes?: string;
}

export interface SmartParseResult {
  description: string;
  amount: number;
  currency: string;
  category: string;
  date: string;
  type: TransactionType;
  status: TransactionStatus;
  owner?: TransactionOwner;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SPREADSHEET = 'SPREADSHEET',
  BUDGET = 'BUDGET',
  ANALYTICS = 'ANALYTICS'
}

export interface BudgetItem {
  category: string;
  heli: number;
  hrushi: number;
}

export interface BudgetPlan {
  income: BudgetItem[];
  expenses: BudgetItem[];
  investments: BudgetItem[];
}
