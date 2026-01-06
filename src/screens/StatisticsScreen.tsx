import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { PieChart, TrendingUp, Calendar } from 'lucide-react-native';
import { useTransactions } from '../hooks/useTransactions';
import { useCalculations } from '../hooks/useCalculations';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { CATEGORY_COLORS } from '../constants/colors';


export const StatisticsScreen: React.FC = () => {
  const { expenses } = useTransactions();
  const { totals, categoryStats, monthlyExpenses } = useCalculations(expenses);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <PieChart size={32} color="#fff" />
          <Text style={styles.title}>Statistics</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <TrendingUp size={20} color="#3B82F6" />
              <Text style={styles.summaryLabel}>This Month</Text>
            </View>
            <Text style={styles.summaryAmount}>
              {formatCurrency(monthlyExpenses)}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Calendar size={20} color="#3B82F6" />
              <Text style={styles.summaryLabel}>Transactions</Text>
            </View>
            <Text style={styles.summaryAmount}>{expenses.length}</Text>
          </View>
        </View>

        {/* Category Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Spending by Category</Text>

          {categoryStats.length === 0 ? (
            <Text style={styles.emptyText}>No expense data available</Text>
          ) : (
            <View style={styles.categoryList}>
              {categoryStats.map(stat => (
                <View key={stat.category} style={styles.categoryItem}>
                  <View style={styles.categoryHeader}>
                    <View style={styles.categoryLeft}>
                      <View
                        style={[
                          styles.categoryDot,
                          {
                            backgroundColor:
                              CATEGORY_COLORS[stat.category] || '#6B7280'
                          }
                        ]}
                      />
                      <Text style={styles.categoryName}>{stat.category}</Text>
                      <Text style={styles.categoryCount}>
                        ({stat.count} transactions)
                      </Text>
                    </View>
                    <View style={styles.categoryRight}>
                      <Text style={styles.categoryAmount}>
                        {formatCurrency(stat.amount)}
                      </Text>
                      <Text style={styles.categoryPercentage}>
                        {formatPercentage(stat.percentage)}
                      </Text>
                    </View>
                  </View>

                  {/* Progress Bar */}
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${stat.percentage}%`,
                          backgroundColor:
                            CATEGORY_COLORS[stat.category] || '#6B7280'
                        }
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Overview Summary */}
        <View style={[styles.card, styles.overviewCard]}>
          <Text style={styles.cardTitle}>Financial Overview</Text>
          <View style={styles.overviewList}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Total Income</Text>
              <Text style={[styles.overviewAmount, styles.incomeText]}>
                {formatCurrency(totals.totalIncome)}
              </Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Total Expenses</Text>
              <Text style={[styles.overviewAmount, styles.expenseText]}>
                {formatCurrency(totals.totalExpense)}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabelBold}>Net Balance</Text>
              <Text
                style={[
                  styles.overviewAmountLarge,
                  totals.balance >= 0 ? styles.incomeText : styles.expenseText
                ]}
              >
                {formatCurrency(totals.balance)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 24,
    gap: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 24,
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    paddingVertical: 32,
  },
  categoryList: {
    gap: 16,
  },
  categoryItem: {
    gap: 8,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  categoryCount: {
    fontSize: 12,
    color: '#6B7280',
  },
  categoryRight: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  categoryPercentage: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  overviewCard: {
    marginBottom: 24,
  },
  overviewList: {
    gap: 12,
  },
  overviewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overviewLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  overviewLabelBold: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  overviewAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  overviewAmountLarge: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  incomeText: {
    color: '#10B981',
  },
  expenseText: {
    color: '#EF4444',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});