import { Transaction, Totals, CategoryStats, TabType } from '../types';

export const calculateTotals = (expenses: Transaction[]) : Totals => {
  const totalIncome = expenses
  .filter(e => e.type === 'income')
  .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = expenses
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

    const balance = totalIncome - totalExpense;

  return { totalIncome, totalExpense, balance };
};

export const filterExpenses = (
  expenses: Transaction[],
  activeTab: TabType
): Transaction[] => {
  return expenses
    .filter(e => activeTab === 'all' || e.type === activeTab)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const calculateCategoryStats = (
  expenses: Transaction[]
): CategoryStats[] => {
  const expensesOnly = expenses.filter(e => e.type === 'expense');
  const totalExpense = expensesOnly.reduce((sum, e) => sum + e.amount, 0);

  const categoryMap = new Map<string, { amount: number; count: number }>();

  expensesOnly.forEach(expense => {
    const current = categoryMap.get(expense.category) || { amount: 0, count: 0 };
    categoryMap.set(expense.category, {
      amount: current.amount + expense.amount,
      count: current.count + 1
    });
  });

  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: totalExpense > 0 ? (data.amount / totalExpense) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const getMonthlyExpenses = (expenses: Transaction[]): number => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses
    .filter(e => {
      const expenseDate = new Date(e.date);
      return e.type === 'expense' &&
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear;
    })
    .reduce((sum, e) => sum + e.amount, 0);
};

export const getRecentTransactions = (
  expenses: Transaction[], 
  limit: number = 5
): Transaction[] => {
  return [...expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};