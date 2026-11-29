import z from "zod";
import { CATEGORY, COLOR } from "../generated/prisma/enums.js";

export const budgetSchema = z.object({
  color: z.enum(COLOR),
  max: z.number().positive(),
  category: z.enum(CATEGORY),
});
