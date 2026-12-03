import z from "zod";
import { CATEGORY } from "../generated/prisma/enums.js";

export const recurringBillSchema = z.object({
  title: z.string().trim().min(1).max(30),
  category: z.enum(CATEGORY),
  dueDay: z.number().int().min(1).max(31),
  amount: z.number().positive(),
});

export const billsQuerySchema = z.object({
  page: z.coerce.number().positive().int().min(1).default(1),
  limit: z.coerce.number().positive().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
});
