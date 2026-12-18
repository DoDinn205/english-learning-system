import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createQuizSchema, updateQuizSchema } from "../validations/QuizValidation";
import CheckOwnership from "../middlewares/OwnershipMiddleware";

import QuizController from "../controllers/QuizController";

const quizRouter = Router();
quizRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuizController.getAll);
quizRouter.post("/:id/publish", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("quiz"), QuizController.publish);
quizRouter.post("/:id/unpublish", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("quiz"), QuizController.unpublish);
quizRouter.get("/:id/detail", Authenticate, Authorize("LECTURER", "ADMIN"), QuizController.getDetailById);
quizRouter.get("/:id/student", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuizController.getStudentDetailById);
quizRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuizController.getById);
quizRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("quiz"), validate(createQuizSchema), QuizController.create);
quizRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("quiz"), validate(updateQuizSchema), QuizController.update);
quizRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("quiz"), QuizController.delete);

export default quizRouter;