import { Router } from "express";
import * as recurringBillsController from "../controllers/recurringBills.controllers.js";
import { auth } from "../middleware/auth.middleware.js";

export const recurringBillsRouter = Router();

recurringBillsRouter.use(auth);

//add a recurring bill
recurringBillsRouter.post("/", recurringBillsController.addRecurringBill);
//get recurring bills
recurringBillsRouter.get("/", recurringBillsController.getRecurringBills);
//delete a recurring bill
recurringBillsRouter.delete(
  "/:id",
  recurringBillsController.deleteRecurringBill,
);
