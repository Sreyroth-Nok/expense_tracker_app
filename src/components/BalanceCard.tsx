import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TrendingUp, TrendingDown } from 'lucide-react-native';
import { formatCurrency } from '../utils/formatters';

interface BalanceCardProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  totalIncome,
  totalExpense
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Total Balance</Text>
      <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
      
      <View style={styles.statsContainer}>
        {/* Income Card */}
        <View style={[styles.statCard, styles.incomeCard]}>
          <View style={styles.statHeader}>
            <TrendingUp size={16} color="#fff" />
            <Text style={styles.statLabel}>Income</Text>
          </View>
          <Text style={styles.statAmount}>{formatCurrency(totalIncome)}</Text>
        </View>
        {/* Expense Card */}
        <View style={[styles.statCard, styles.expenseCard]}>
          <View style={styles.statHeader}>
            <TrendingDown size={16} color="#fff" />
            <Text style={styles.statLabel}>Expenses</Text>
          </View>
          <Text style={styles.statAmount}>{formatCurrency(totalExpense)}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  label: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  incomeCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  expenseCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  statLabel: {
    color: '#fff',
    fontSize: 12,
  },
  statAmount: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
