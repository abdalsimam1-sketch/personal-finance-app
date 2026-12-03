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
