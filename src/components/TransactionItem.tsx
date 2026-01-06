import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TrendingUp, TrendingDown, X } from 'lucide-react-native';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/formatters';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: number) => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onDelete
}) => {
  const isIncome = transaction.type === 'income';

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={[
          styles.iconContainer,
          isIncome ? styles.incomeIcon : styles.expenseIcon
        ]}>
          {isIncome ? (
            <TrendingUp size={24} color={isIncome ? '#10B981' : '#EF4444'} />
          ) : (
            <TrendingDown size={24} color="#EF4444" />
          )}
        </View>

        {/* Details */}
        <View style={styles.details}>
          <Text style={styles.title}>{transaction.title}</Text>
          <View style={styles.metaContainer}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{transaction.category}</Text>
            </View>
            <Text style={styles.date}>{transaction.date}</Text>
          </View>
        </View>

        {/* Amount & Delete */}
        <View style={styles.rightSection}>
          <Text style={[
            styles.amount,
            isIncome ? styles.incomeAmount : styles.expenseAmount
          ]}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount).substring(1)}
          </Text>
          <TouchableOpacity
            onPress={() => onDelete(transaction.id)}
            style={styles.deleteButton}
            activeOpacity={0.6}
          >
            <X size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  incomeIcon: {
    backgroundColor: '#D1FAE5',
  },
  expenseIcon: {
    backgroundColor: '#FEE2E2',
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#6B7280',
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  incomeAmount: {
    color: '#10B981',
  },
  expenseAmount: {
    color: '#EF4444',
  },
  deleteButton: {
    padding: 4,
  },
});