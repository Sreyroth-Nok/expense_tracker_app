import { useMemo } from 'react';
import { Transaction, Totals, CategoryStats } from '../types';
import { 
  calculateTotals, 
  calculateCategoryStats, 
  getMonthlyExpenses 
} from '../utils/calculations';


interface UseCalculationsReturn {
  totals: Totals;
  categoryStats: CategoryStats[];
  monthlyExpenses: number;
}

export const useCalculations = (
  expenses: Transaction[]
): UseCalculationsReturn => {
  const totals = useMemo(() => calculateTotals(expenses), [expenses]);
  
  const categoryStats = useMemo(
    () => calculateCategoryStats(expenses), 
    [expenses]
  );
  
  const monthlyExpenses = useMemo(
    () => getMonthlyExpenses(expenses), 
    [expenses]
  );

  return {
    totals,
    categoryStats,
    monthlyExpenses
  };
};