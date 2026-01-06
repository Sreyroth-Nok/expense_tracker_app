import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Plus } from "lucide-react-native";
import { TabType, Transaction } from "../types";
import { useTransactions } from "../hooks/useTransactions";
import { useCalculations } from "../hooks/useCalculations";
import { filterExpenses } from "../utils/calculations";
import { Header } from "../components/Header";
import { TabNavigation } from "../components/TabNavigation";
import { TransactionList } from "../components/TransactionList";
import { AddTransactionModal } from "../components/AddTransactionModal";

export const HomeScreen: React.FC = () => {
  const { expenses, addTransaction, deleteTransaction } = useTransactions();
  const { totals } = useCalculations(expenses);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const filteredExpenses = filterExpenses(expenses, activeTab);

  const handleAddTransaction = (transaction: Omit<Transaction, "id">): void => {
    addTransaction(transaction);
    setShowModal(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header
          balance={totals.balance}
          totalIncome={totals.totalIncome}
          totalExpense={totals.totalExpense}
        />

        <View style={styles.tabContainer}>
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </View>

        {/* Transaction List */}
        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TransactionList
            transactions={filteredExpenses}
            onDelete={deleteTransaction}
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowModal(true)}
        activeOpacity={0.8}
      >
        <Plus size={32} color="#fff" />
      </TouchableOpacity>


      <AddTransactionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddTransaction}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  tabContainer: {
    paddingHorizontal: 24,
    marginTop: 24,
  },

  listContainer: {
    paddingHorizontal: 24,
    marginTop: 24,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
    fontFamily: "romance",
  },
  fab: {
    position: "absolute",
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
});
