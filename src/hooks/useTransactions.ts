import { useState } from 'react';
import { Transaction } from '../types';
import { INITIAL_EXPENSES } from '../constants/categories';

interface UseTransactionsReturn {
  expenses: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: number, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: number) => void;
  clearAllTransactions: () => void;
}

export const useTransactions = (): UseTransactionsReturn => {
  const [expenses, setExpenses] = useState<Transaction[]>(INITIAL_EXPENSES);

  const addTransaction = (transaction: Omit<Transaction, 'id'>): void => {
    const newTransaction: Transaction = {
      id: Date.now(),
      ...transaction,
      amount: parseFloat(transaction.amount.toString())
    };
    setExpenses(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (
    id: number, 
    updatedData: Partial<Transaction>
  ): void => {
    setExpenses(prev => 
      prev.map(expense => 
        expense.id === id 
          ? { ...expense, ...updatedData } 
          : expense
      )
    );
  };

  const deleteTransaction = (id: number): void => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const clearAllTransactions = (): void => {
    setExpenses([]);
  };

  return {
    expenses,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAllTransactions
  };
};