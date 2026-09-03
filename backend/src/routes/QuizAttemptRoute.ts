import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { startQuizAttemptSchema, submitQuizAttemptSchema } from "../validations/QuizAttemptValidation";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import QuizAttemptController from "../controllers/QuizAttemptController";

const quizAttemptRouter = Router();

quizAttemptRouter.get("/", Authenticate, Authorize("ADMIN"), QuizAttemptController.getAll);
quizAttemptRouter.post("/start", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), validate(startQuizAttemptSchema), QuizAttemptController.start);
quizAttemptRouter.post("/:id/submit", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), validate(submitQuizAttemptSchema), QuizAttemptController.submit);
quizAttemptRouter.get("/admin/:id", Authenticate, Authorize("ADMIN"), QuizAttemptController.getDetail);
quizAttemptRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuizAttemptController.getResult);
quizAttemptRouter.get("/history", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuizAttemptController.getHistory);

export default quizAttemptRouter;