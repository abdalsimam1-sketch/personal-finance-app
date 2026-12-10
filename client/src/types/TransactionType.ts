export type TransactionType = {
  id?: string;
  name: string;
  date: string;
  amount: number;
  category: string;
  type: string;
  recurringBillId?: string | undefined;
};
