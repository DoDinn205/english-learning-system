import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { startQuizAttemptSchema, submitQuizAttemptSchema } from "../validations/QuizAttemptValidation";
import Authenticate from "../middlewares/AuthenticateMiddleware";

import QuizAttemptController from "../controllers/QuizAttemptController";

const quizAttemptRouter = Router();
quizAttemptRouter.post("/start", Authenticate, validate(startQuizAttemptSchema), QuizAttemptController.start);
quizAttemptRouter.post("/:id/submit", Authenticate, validate(submitQuizAttemptSchema), QuizAttemptController.submit);

export default quizAttemptRouter;