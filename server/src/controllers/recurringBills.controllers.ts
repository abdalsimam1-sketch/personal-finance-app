import type { Request, Response } from "express";
import * as recurringBillsServices from "../services/recurringBills.services.js";
import {
  billsQuerySchema,
  recurringBillSchema,
} from "../validations/recurringBills.validations.js";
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

export const getRecurringBills = async (req: Request, res: Response) => {
  const userId = req.user!.id;

  const { data, success, error } = billsQuerySchema.safeParse(req.query);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }
  const {
    bills,
    count,
    totalPages,
    totalBills,
    paid,
    upcoming,
    dueSoon,
    paidCount,
    upcomingCount,
    dueSoonCount,
  } = await recurringBillsServices.getRecurringBillsService(
    userId,
    data.page,
    data.limit,
    data.search,
  );

  res.status(200).json({
    success: true,
    message: "Recurring bills found",
    data: {
      bills,
      count,
      totalPages,
      totalBills,
      paid,
      upcoming,
      dueSoon,
      paidCount,
      upcomingCount,
      dueSoonCount,
    },
  });
};

export const deleteRecurringBill = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const id = req.params.id as string;

  await recurringBillsServices.deleteRecurringBillService(userId, id);

  res.status(200).json({
    success: true,
    message: "Bill deleted successfully",
    data: {},
  });
};
