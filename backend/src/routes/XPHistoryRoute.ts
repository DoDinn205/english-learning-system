import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import XPHistoryController from "../controllers/XPHistoryController";

const xpHistoryRouter = Router();

xpHistoryRouter.get("/", Authenticate, Authorize("ADMIN"), XPHistoryController.getAll);
xpHistoryRouter.get("/my", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), XPHistoryController.getMyXPHistory);

export default xpHistoryRouter;