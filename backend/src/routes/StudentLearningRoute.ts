import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import StudentLearningController from "../controllers/StudentLearningController";

const studentLearningRouter = Router();

studentLearningRouter.get("/courses/:courseId/learning", Authenticate, Authorize("STUDENT"), StudentLearningController.getCourseLearning);

export default studentLearningRouter;