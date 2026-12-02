import type { TransactionType } from "./TransactionType";

export type BudgetType = {
  id: string;
  max: number;
  category: string;
  spent: number;
  remaining: number;
  color: string;
  transactions: TransactionType[];
};

export type BudgetFormType = {
  max: number;
  category: string;
  color: string;
};

export type SummaryType = {
  totalSpent: number;
  totalMax: number;
  budgets: {
    category: string;
    color: string;
    max: number;
    spent: number;
  }[];
};
