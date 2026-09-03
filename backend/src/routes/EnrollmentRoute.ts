import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import EnrollmentController from "../controllers/EnrollmentController";

const enrollmentRouter = Router();
enrollmentRouter.get("/", Authenticate, Authorize("ADMIN"), EnrollmentController.getAll);
enrollmentRouter.post("/", Authenticate, Authorize("ADMIN"), EnrollmentController.create);
enrollmentRouter.delete("/:id", Authenticate, Authorize("ADMIN"), EnrollmentController.deleteById);
enrollmentRouter.post("/:courseId", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.enroll);
enrollmentRouter.get("/my", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.getMyEnrollments);
enrollmentRouter.delete("/course/:courseId", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), EnrollmentController.unenroll);

export default enrollmentRouter;