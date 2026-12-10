export type RecurringBillType = {
  id: string;
  title: string;
  dueDay: number;
  amount: string;
  category: string;
  status: "paid" | "upcoming" | "dueSoon";
};

export type RecurringBillsDataType = {
  bills: RecurringBillType[];
  count: number;
  totalPages: number;
  totalBills: number;
  paid: number;
  upcoming: number;
  dueSoon: number;
  paidCount: number;
  upcomingCount: number;
  dueSoonCount: number;
};

export type RecurringBillQueryParamsType = {
  page: number;
  limit: number;
  search?: string;
};

export type RecurringBillFormType = {
  title: string;
  dueDay: number;
  amount: number;
  category: string;
};
