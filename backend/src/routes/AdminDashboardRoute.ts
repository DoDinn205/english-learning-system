import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import DashboardController from "../controllers/AdminDashboardController";

const adminDashboardRouter = Router();

adminDashboardRouter.get("/", Authenticate, Authorize("ADMIN"), DashboardController.getDashboard);

export default adminDashboardRouter;