import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createLessonSchema, updateLessonSchema } from "../validations/LessonValidation";
import CheckOwnership from "../middlewares/OwnershipMiddleware";

import LessonController from "../controllers/LessonController";

const lessonRouter = Router();
lessonRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), LessonController.getAll);
lessonRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), LessonController.getById);
lessonRouter.get("/:id/student", Authenticate, Authorize("STUDENT"), LessonController.getStudentLessonById);
lessonRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("lesson"), validate(createLessonSchema), LessonController.create);
lessonRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("lesson"), validate(updateLessonSchema), LessonController.update);
lessonRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("lesson"), LessonController.delete);

export default lessonRouter;