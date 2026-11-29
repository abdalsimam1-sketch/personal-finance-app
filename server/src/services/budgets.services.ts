import { prisma } from "../lib/prisma.js";
import type { CATEGORY, COLOR } from "../generated/prisma/enums.js";
import { Conflict } from "../errors/errors.js";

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
