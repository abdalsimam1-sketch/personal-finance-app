import z from "zod";
import { CATEGORY } from "../generated/prisma/enums.js";

export const recurringBillSchema = z.object({
  title: z.string().trim().min(1).max(30),
  category: z.enum(CATEGORY),
  dueDay: z.number().int().min(1).max(31),
  amount: z.number().positive(),
});
