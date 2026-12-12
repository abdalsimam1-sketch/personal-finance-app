import * as overviewServices from "../services/overview.services.js";
import type { Request, Response } from "express";

export const getOverview = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const {
    currentBalance,
    income,
    expenses,
    pots,
    budgets,
    transactions,
    recurringBills,
  } = await overviewServices.getOverviewService(userId);

  res.status(200).json({
    success: true,
    message: "Overview returned",
    data: {
      currentBalance,
      income,
      expenses,
      pots,
      budgets,
      transactions,
      recurringBills,
    },
  });
};
