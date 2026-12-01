import { Router } from "express";
export const budgetsRouter = Router();
import * as budgetsControllers from "../controllers/budgets.controllers.js";
import { auth } from "../middleware/auth.middleware.js";

budgetsRouter.use(auth);

//add budget
budgetsRouter.post("/", budgetsControllers.addBudget);
//get budgets with the latest 3 transactions
budgetsRouter.get("/", budgetsControllers.getBudgets);
//summary
budgetsRouter.get("/summary", budgetsControllers.summary);
//edit budgets
budgetsRouter.patch("/:id", budgetsControllers.editBudget);
//delete budgets
budgetsRouter.delete("/:id", budgetsControllers.deleteBudget);
