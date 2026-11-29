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
