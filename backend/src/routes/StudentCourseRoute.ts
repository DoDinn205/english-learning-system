import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import StudentCourseController from "../controllers/StudentCourseController";

const studentCourseRouter = Router();

studentCourseRouter.get("/courses", Authenticate, Authorize("STUDENT"), StudentCourseController.getMyCourses);
studentCourseRouter.get("/courses/:id", Authenticate, Authorize("STUDENT"), StudentCourseController.getById);

export default studentCourseRouter;