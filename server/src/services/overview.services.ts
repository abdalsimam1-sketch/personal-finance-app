import { prisma } from "../lib/prisma.js";

export const getOverviewService = async (userId: string) => {
  const [
    incomeAggregate,
    expensesAggregate,
    potsSummary,
    budgetsSummary,
    transactionsSummary,
  ] = await Promise.all([
    prisma.transaction.aggregate({
      where: {
        userId,
        type: "addition",
      },
      _sum: { amount: true },
    }),

    prisma.transaction.aggregate({
      where: {
        userId,
        type: "withdrawal",
      },
      _sum: { amount: true },
    }),

    prisma.pot.findMany({
      where: {
        userId,
      },
      take: 4,
    }),

    prisma.budget.findMany({
      where: {
        userId,
      },
      take: 4,
    }),

    prisma.transaction.findMany({
      where: {
        userId,
      },
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
    }),
  ]);

  const potsTotal = potsSummary.reduce(
    (sum, item) => sum + Number(item.totalSaved),
    0,
  );
  const budgetsTotalMax = budgetsSummary.reduce(
    (sum, item) => sum + Number(item.max),
    0,
  );
  const categories = budgetsSummary.map((item) => item.category);
  const budgetsTotalSpentAggregate = await prisma.transaction.aggregate({
    where: {
      userId,
      type: "withdrawal",
      category: { in: categories },
    },
    _sum: {
      amount: true,
    },
  });

  const income = Number(incomeAggregate._sum.amount ?? 0);
  const expenses = Number(expensesAggregate._sum.amount ?? 0);
  const budgetsTotalSpent = Number(budgetsTotalSpentAggregate._sum.amount ?? 0);
  const currentBalance = income - expenses;

  const now = new Date();
  const today = now.getDate();
  const month = now.getMonth();
  const year = now.getFullYear();
  const startOfMonth = new Date(year, month, 1);
  const endOfMonth = new Date(year, month + 1, 1);

  let paid = 0;
  let upcoming = 0;
  let dueSoon = 0;

  const billsStatusCalculations = await prisma.recurringBill.findMany({
    where: {
      userId,
    },
    include: {
      transactions: {
        where: {
          date: { gte: startOfMonth, lt: endOfMonth },
        },
      },
    },
  });

  for (const bill of billsStatusCalculations) {
    const amount = Number(bill.amount);
    if (bill.transactions.length > 0) {
      paid += amount;
    } else {
      upcoming += amount;
      const daysLeft = bill.dueDay - today;
      if (daysLeft >= 0 && daysLeft <= 5) {
        dueSoon += amount;
      }
    }
  }

  const pots = {
    potsTotal,
    potsSummary,
  };
  const budgets = {
    budgetsSummary,
    budgetsTotalMax,
    budgetsTotalSpent,
  };
  const transactions = {
    transactionsSummary,
  };
  const recurringBills = { paid, upcoming, dueSoon };

  return {
    currentBalance,
    income,
    expenses,
    pots,
    budgets,
    transactions,
    recurringBills,
  };
};
