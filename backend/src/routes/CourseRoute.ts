import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createCourseSchema, updateCourseSchema } from "../validations/CourseValidation";

import CourseController from "../controllers/CourseController";

const courseRouter = Router();
courseRouter.get("/", CourseController.getAll);
courseRouter.get("/:id", CourseController.getById);
courseRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createCourseSchema), CourseController.create);
courseRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateCourseSchema), CourseController.update);
courseRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CourseController.delete);

export default courseRouter;