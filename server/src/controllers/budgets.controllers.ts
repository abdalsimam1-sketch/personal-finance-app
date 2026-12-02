import type { Response, Request } from "express";
import { budgetSchema } from "../validations/budgets.validations.js";
import * as budgetsServices from "../services/budgets.services.js";
import { BadRequest } from "../errors/errors.js";

export const addBudget = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { data, success, error } = budgetSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }
  const budget = await budgetsServices.addBudgetService(userId, data);

  res.status(201).json({
    success: true,
    message: "Budget added successfully",
    data: {
      budget,
    },
  });
};

export const getBudgets = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const budgets = await budgetsServices.getBudgetsService(userId);

  res.status(200).json({
    success: true,
    message: "Budgets found",
    data: {
      budgets,
    },
  });
};

export const editBudget = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const budgetId = req.params.id as string;

  const { success, data, error } = budgetSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }

  const budget = await budgetsServices.editBudgetService(
    userId,
    budgetId,
    data,
  );

  res.status(200).json({
    success: true,
    message: "Budget edited successfully",
    data: {
      budget,
    },
  });
};

export const deleteBudget = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const budgetId = req.params.id as string;

  const budget = await budgetsServices.deleteBudgetService(userId, budgetId);

  res.status(200).json({
    success: true,
    message: "Budget deleted successfully",
    data: {
      budget,
    },
  });
};

export const summary = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { totalSpent, totalMax, budgets } =
    await budgetsServices.summaryService(userId);

  res.status(200).json({
    success: true,
    message: "Summary found",
    data: {
      totalMax,
      totalSpent,
      budgets,
    },
  });
};
