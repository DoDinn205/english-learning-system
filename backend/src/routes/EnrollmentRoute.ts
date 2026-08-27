import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import EnrollmentController from "../controllers/EnrollmentController";

const enrollmentRouter = Router();
enrollmentRouter.post("/:courseId", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.enroll);
enrollmentRouter.get("/my", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.getMyEnrollments);
enrollmentRouter.delete("/:courseId", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.unenroll);


export default enrollmentRouter;