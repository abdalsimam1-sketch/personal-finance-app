import type { BudgetType } from "./BudgetType";
import type { PotType } from "./PotType";

import type { TransactionType } from "./TransactionType";

export type OverviewType = {
  currentBalance: number;
  income: number;
  expenses: number;
  pots: {
    potsTotal: number;
    potsSummary: PotType[];
  };
  budgets: {
    budgetsSummary: BudgetType[];
    budgetsTotalMax: number;
    budgetsTotalSpent: number;
  };
  transactions: {
    transactionsSummary: TransactionType[];
  };
  recurringBills: {
    paid: number;
    upcoming: number;
    dueSoon: number;
  };
};
