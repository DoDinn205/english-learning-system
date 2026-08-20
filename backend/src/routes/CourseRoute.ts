import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createCourseSchema, updateCourseSchema } from "../validations/CourseValidation";

import CourseController from "../controllers/CourseController";

const courseRouter = Router();
courseRouter.get("/", CourseController.getAll);
courseRouter.get("/:id", CourseController.getById);
courseRouter.post("/", validate(createCourseSchema), CourseController.create);
courseRouter.put("/:id", validate(updateCourseSchema), CourseController.update);
courseRouter.delete("/:id", CourseController.delete);

export default courseRouter;