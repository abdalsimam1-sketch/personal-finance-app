import { prisma } from "../lib/prisma.js";
import type { CATEGORY, COLOR } from "../generated/prisma/enums.js";
import { Conflict, NotFound } from "../errors/errors.js";

export const addBudgetService = async (
  userId: string,
  {
    color,
    category,
    max,
  }: {
    color: COLOR;
    category: CATEGORY;
    max: number;
  },
) => {
  const existing = await prisma.budget.findFirst({
    where: {
      userId,
      OR: [{ category }, { color }],
    },
  });
  if (existing) {
    if (existing.category === category) {
      throw new Conflict("A budget in this category already exists");
    }
    throw new Conflict("A budget with this color already exists");
  }

  const budget = await prisma.budget.create({
    data: {
      color,
      category,
      max,
      userId,
    },
  });
  return budget;
};

export const getBudgetsService = async (userId: string) => {
  const existingBudgets = await prisma.budget.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (existingBudgets.length === 0) {
    return [];
  }
  const budgets = [];

  for (let i = 0; i < existingBudgets.length; i++) {
    const budget = existingBudgets[i]!;
    const transactions = await prisma.transaction.findMany({
      where: {
        category: budget.category,
        userId,
        type: "withdrawal",
      },
      take: 3,
      orderBy: {
        createdAt: "desc",
      },
    });

    const spentResult = await prisma.transaction.aggregate({
      where: {
        category: budget.category,
        userId,
        type: "withdrawal",
      },
      _sum: { amount: true },
    });

    const spent = Number(spentResult._sum.amount ?? 0);
    const remaining = Math.max(Number(budget.max) - spent, 0);
    budgets.push({ ...budget, transactions, spent, remaining });
  }
  return budgets;
};

export const editBudgetService = async (
  userId: string,
  budgetId: string,
  {
    color,
    category,
    max,
  }: {
    color: COLOR;
    category: CATEGORY;
    max: number;
  },
) => {
  const existingBudget = await prisma.budget.findFirst({
    where: {
      userId,
      id: budgetId,
    },
  });
  if (!existingBudget) {
    throw new NotFound();
  }

  const checkDuplicateBudget = await prisma.budget.findFirst({
    where: {
      userId,
      NOT: { id: budgetId },
      OR: [{ color }, { category }],
    },
  });
  if (checkDuplicateBudget) {
    if (checkDuplicateBudget.category === category) {
      throw new Conflict("A budget in this category already exists");
    }
    if (checkDuplicateBudget.color === color) {
      throw new Conflict("A budget with this color already exists");
    }
  }

  const budget = await prisma.budget.update({
    where: {
      id: budgetId,
    },
    data: {
      max,
      color,
      category,
    },
  });
  return budget;
};

export const deleteBudgetService = async (userId: string, budgetId: string) => {
  let budget = await prisma.budget.findFirst({
    where: {
      userId,
      id: budgetId,
    },
  });
  if (!budget) {
    throw new NotFound();
  }
  budget = await prisma.budget.delete({
    where: {
      userId,
      id: budgetId,
    },
  });

  return budget;
};
