

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  category: string;
  type: 'expense' | 'income';
  date: string;
}

export interface Totals {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface TransactionFormData {
  title: string;
  amount: string;
  category: string;
  type: 'expense' | 'income';
  date: string;
}

export type TabType = 'all' | 'expense' | 'income';

export interface CategoryStats {
  category: string;
  amount: number;
  percentage: number;
  count: number;
}

export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  balance: number;
}