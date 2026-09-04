import { Router } from "express";

import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import StudentDashboardController from "../controllers/StudentDashboardController";

const studentDashboardRouter = Router();

studentDashboardRouter.get("/", Authenticate, Authorize("STUDENT"), StudentDashboardController.getDashboard);

export default studentDashboardRouter;