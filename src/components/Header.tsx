import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Wallet } from "lucide-react-native";
import { BalanceCard } from "./BalanceCard";

interface HeaderProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export const Header: React.FC<HeaderProps> = ({
  balance,
  totalIncome,
  totalExpense,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Expense Tracker</Text>
        <Wallet size={32} color="#fff" />
      </View>

      <BalanceCard
        balance={balance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
});
