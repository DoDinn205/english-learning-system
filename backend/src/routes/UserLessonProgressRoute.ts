import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import UserLessonProgressController from "../controllers/UserLessonProgressController";

const userLessonProgressRouter = Router();

userLessonProgressRouter.get("/",Authenticate,Authorize("ADMIN"),UserLessonProgressController.getAll);
userLessonProgressRouter.get("/my", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController.getMyProgress);
userLessonProgressRouter.post("/:lessonId/start", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController.start);
userLessonProgressRouter.post("/:lessonId/complete", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController.complete);

export default userLessonProgressRouter;

