import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { startQuizAttemptSchema } from "../validations/QuizAttemptValidation";
import Authenticate from "../middlewares/AuthenticateMiddleware";

import QuizAttemptController from "../controllers/QuizAttemptController";

const quizAttemptRouter = Router();
quizAttemptRouter.post("/start", Authenticate, validate(startQuizAttemptSchema), QuizAttemptController.start);

export default quizAttemptRouter;