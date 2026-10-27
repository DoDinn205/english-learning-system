"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const EnrollmentController_1 = __importDefault(require("../controllers/EnrollmentController"));
const enrollmentRouter = (0, express_1.Router)();
enrollmentRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), EnrollmentController_1.default.getAll);
enrollmentRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), EnrollmentController_1.default.create);
enrollmentRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), EnrollmentController_1.default.deleteById);
enrollmentRouter.post("/:courseId", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), EnrollmentController_1.default.enroll);
enrollmentRouter.get("/my", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), EnrollmentController_1.default.getMyEnrollments);
enrollmentRouter.delete("/course/:courseId", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), EnrollmentController_1.default.unenroll);
exports.default = enrollmentRouter;
