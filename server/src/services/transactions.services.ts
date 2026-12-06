import { NotFound } from "../errors/errors.js";
import { prisma } from "../lib/prisma.js";
import type { CATEGORY } from "../generated/prisma/enums.js";

export const addTransactionService = async (
  userId: string,
  {
    name,
    amount,
    date,
    category,
    type,
    recurringBillId,
  }: {
    name: string;
    amount: number;
    date: Date;
    category: CATEGORY;
    type: "addition" | "withdrawal";
    recurringBillId?: string | undefined;
  },
) => {
  if (recurringBillId) {
    const bill = await prisma.recurringBill.findFirst({
      where: {
        id: recurringBillId,
        category,
        userId,
      },
    });

    if (!bill) {
      throw new NotFound();
    }
  }

  const transaction = await prisma.transaction.create({
    data: {
      recurringBillId,
      name,
      amount,
      userId,
      date,
      category,
      type,
    },
  });

  return transaction;
};

export const getTransactionsService = async (
  userId: string,
  page: number,
  limit: number,
  search?: string,
  filter?: string,
  category?: string,
) => {
  const skip = (page - 1) * limit;
  const take = limit;
  const where: any = {
    userId,
  };
  if (search) {
    where.name = {
      contains: search,
      mode: "insensitive",
    };
  }
  if (category) {
    where.category = category;
  }

  let orderBy: any = { createdAt: "desc" };

  if (filter === "oldest") {
    orderBy = { createdAt: "asc" };
  } else if (filter === "a-z") {
    orderBy = { name: "asc" };
  } else if (filter === "z-a") {
    orderBy = { name: "desc" };
  } else if (filter === "highest") {
    orderBy = { amount: "desc" };
  } else if (filter === "lowest") {
    orderBy = { amount: "asc" };
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy,
    skip,
    take,
  });
  const count = await prisma.transaction.count({ where });
  const totalPages = Math.ceil(count / take);

  return { transactions, count, totalPages };
};

export const editTransactionService = async (
  transactionId: string,
  userId: string,
  {
    name,
    amount,
    date,
    category,
    type,
    recurringBillId,
  }: {
    name: string;
    amount: number;
    date: Date;
    category: CATEGORY;
    recurringBillId?: string | undefined;
    type: "addition" | "withdrawal";
  },
) => {
  if (recurringBillId) {
    const bill = await prisma.recurringBill.findFirst({
      where: {
        id: recurringBillId,
        category,
        userId,
      },
    });

    if (!bill) {
      throw new NotFound();
    }
  }
  let transaction = await prisma.transaction.findFirst({
    where: {
      userId,
      id: transactionId,
    },
  });
  if (!transaction) {
    throw new NotFound();
  }

  transaction = await prisma.transaction.update({
    where: {
      id: transactionId,
    },
    data: {
      name,
      amount,
      date,
      category,
      type,
      recurringBillId,
    },
  });

  return transaction;
};

export const deleteTransactionService = async (
  userId: string,
  transactionId: string,
) => {
  let transaction = await prisma.transaction.findFirst({
    where: {
      userId,
      id: transactionId,
    },
  });
  if (!transaction) {
    throw new NotFound();
  }
  transaction = await prisma.transaction.delete({
    where: {
      userId,
      id: transactionId,
    },
  });

  return transaction;
};
