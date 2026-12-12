import { Router } from "express";
import { auth } from "../middleware/auth.middleware.js";
import * as overviewControllers from "../controllers/overview.controllers.js";

export const overviewRouter = Router();
overviewRouter.use(auth);

overviewRouter.get("/", overviewControllers.getOverview);
