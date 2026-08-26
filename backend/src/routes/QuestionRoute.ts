import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createQuestionSchema, updateQuestionSchema } from "../validations/QuestionValidation";

import QuestionController from "../controllers/QuestionController";

const questionRouter = Router();
questionRouter.get("/", QuestionController.getAll);
questionRouter.get("/:id", QuestionController.getById);
questionRouter.post("/", validate(createQuestionSchema), QuestionController.create);
questionRouter.put("/:id", validate(updateQuestionSchema), QuestionController.update);
questionRouter.delete("/:id", QuestionController.delete);

export default questionRouter;