import { Transaction } from "../types";

export const CATEGORIES: string[] = [
  "Food",
  "Transport",
  "Bills",
  "Entertainment",
  "Shopping",
  "Health",
  "Income",
  "Other",
];

export const INITIAL_EXPENSES: Transaction[] = [
  {
    id: 1,
    title: "Grocery Shopping",
    amount: 85.5,
    category: "Food",
    type: "expense",
    date: "2026-01-02",
  },
  {
    id: 2,
    title: "Salary",
    amount: 3500,
    category: "Income",
    type: "income",
    date: "2026-01-01",
  },
  {
    id: 3,
    title: "Electric Bill",
    amount: 120,
    category: "Bills",
    type: "expense",
    date: "2025-12-28",
  },
  {
    id: 4,
    title: "Test",
    amount: 150,
    category: "Food",
    type: "expense",
    date: "2025-12-28"
  }
];
