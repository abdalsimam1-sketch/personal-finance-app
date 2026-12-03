import type { Request, Response } from "express";
import * as recurringBillsServices from "../services/recurringBills.services.js";
import { recurringBillSchema } from "../validations/recurringBills.validations.js";
import { BadRequest } from "../errors/errors.js";

export const addRecurringBill = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { data, success, error } = recurringBillSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }

  const bill = await recurringBillsServices.addRecurringBillService(
    userId,
    data,
  );

  res.status(201).json({
    success: true,
    message: "Recurring bill created",
    data: {
      bill,
    },
  });
};
