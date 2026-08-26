import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createQuizSchema, updateQuizSchema } from "../validations/QuizValidation";

import QuizController from "../controllers/QuizController";

const quizRouter = Router();
quizRouter.get("/", QuizController.getAll);
quizRouter.post("/:id/publish", QuizController.publish);
quizRouter.post("/:id/unpublish", QuizController.unpublish);
quizRouter.get("/:id/detail", QuizController.getDetailById);
quizRouter.get("/:id/student",QuizController.getStudentDetailById);
quizRouter.get("/:id", QuizController.getById);
quizRouter.post("/", validate(createQuizSchema), QuizController.create);
quizRouter.put("/:id", validate(updateQuizSchema), QuizController.update);
quizRouter.delete("/:id", QuizController.delete);

export default quizRouter;