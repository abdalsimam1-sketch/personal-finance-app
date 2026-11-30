import type { TransactionType } from "./TransactionType";

export type BudgetType = {
  id: string;
  max: string;
  category: string;
  spent: number;
  remaining: number;
  color: string;
  transactions: TransactionType[];
};
