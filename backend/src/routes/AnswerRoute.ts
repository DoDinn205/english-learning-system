import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createAnswerSchema, updateAnswerSchema } from "../validations/AnswerValidation";

import AnswerController from "../controllers/AnswerController";

const answerRouter = Router();
answerRouter.get("/", AnswerController.getAll);
answerRouter.get("/:id", AnswerController.getById);
answerRouter.post("/", validate(createAnswerSchema), AnswerController.create);
answerRouter.put("/:id", validate(updateAnswerSchema), AnswerController.update);
answerRouter.delete("/:id", AnswerController.delete);

export default answerRouter;