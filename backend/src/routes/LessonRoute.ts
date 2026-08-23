import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createLessonSchema, updateLessonSchema } from "../validations/LessonValidation";

import LessonController from "../controllers/LessonController";

const lessonRouter = Router();
lessonRouter.get("/", LessonController.getAll);
lessonRouter.get("/:id", LessonController.getById);
lessonRouter.post("/", validate(createLessonSchema), LessonController.create);
lessonRouter.put("/:id", validate(updateLessonSchema), LessonController.update);
lessonRouter.delete("/:id", LessonController.delete);

export default lessonRouter;