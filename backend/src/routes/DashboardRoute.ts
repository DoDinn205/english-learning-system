import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import DashboardController from "../controllers/DashboardController";

const dashboardRouter = Router();

dashboardRouter.get("/", Authenticate, Authorize("ADMIN"), DashboardController.getDashboard);

export default dashboardRouter;