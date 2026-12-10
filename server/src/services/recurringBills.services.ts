import { NotFound } from "../errors/errors.js";
import type { CATEGORY } from "../generated/prisma/enums.js";
import { prisma } from "../lib/prisma.js";

export const addRecurringBillService = async (
  userId: string,
  {
    title,
    category,
    dueDay,
    amount,
  }: { title: string; category: CATEGORY; dueDay: number; amount: number },
) => {
  const bill = await prisma.recurringBill.create({
    data: {
      userId,
      title,
      category,
      dueDay,
      amount,
    },
  });
  return bill;
};

export const getRecurringBillsService = async (
  userId: string,
  page: number,
  limit: number,
  search?: string,
) => {
  const skip = (page - 1) * limit;
  const take = limit;

  const where: any = { userId };

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  const today = now.getDate();

  const startOfMonth = new Date(year, month, 1);
  const endOfMonth = new Date(year, month + 1, 1);

  if (search) {
    where.title = { contains: search, mode: "insensitive" };
  }

  const bills = await prisma.recurringBill.findMany({
    where,
    orderBy: {
      createdAt: "desc",
    },
    take,
    skip,
    include: {
      transactions: {
        where: {
          date: { gte: startOfMonth, lt: endOfMonth },
        },
      },
    },
  });

  const count = await prisma.recurringBill.count({
    where,
  });

  const totalPages = Math.ceil(count / take);

  const total = await prisma.recurringBill.aggregate({
    where: {
      userId,
    },
    _sum: { amount: true },
  });

  const monthlyBills = await prisma.recurringBill.findMany({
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

  let paid = 0;
  let upcoming = 0;
  let dueSoon = 0;

  let paidCount = 0;
  let upcomingCount = 0;
  let dueSoonCount = 0;

  for (const bill of monthlyBills) {
    const amount = Number(bill.amount);
    if (bill.transactions.length > 0) {
      paid += amount;
      paidCount++;
    } else {
      upcoming += amount;
      upcomingCount++;
      const daysLeft = bill.dueDay - today;
      if (daysLeft >= 0 && daysLeft <= 5) {
        dueSoon += amount;
        dueSoonCount++;
      }
    }
  }
  const billswithStatus = bills.map(({ transactions, ...rest }) => ({
    ...rest,
    status:
      transactions.length > 0
        ? "paid"
        : rest.dueDay - today >= 0 && rest.dueDay - today <= 5
          ? "dueSoon"
          : "upcoming",
  }));

  const totalBills = Number(total?._sum?.amount ?? 0);

  return {
    bills: billswithStatus,
    count,
    totalPages,
    totalBills,
    paid,
    upcoming,
    dueSoon,
    paidCount,
    upcomingCount,
    dueSoonCount,
  };
};

export const deleteRecurringBillService = async (
  userId: string,
  recurringBillId: string,
) => {
  const bill = await prisma.recurringBill.deleteMany({
    where: {
      userId,
      id: recurringBillId,
    },
  });
  if (bill.count === 0) {
    throw new NotFound();
  }
};
