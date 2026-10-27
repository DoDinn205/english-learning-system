"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const LessonValidation_1 = require("../validations/LessonValidation");
const LessonController_1 = __importDefault(require("../controllers/LessonController"));
const lessonRouter = (0, express_1.Router)();
lessonRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), LessonController_1.default.getAll);
lessonRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), LessonController_1.default.getById);
lessonRouter.get("/:id/student", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT"), LessonController_1.default.getStudentLessonById);
lessonRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(LessonValidation_1.createLessonSchema), LessonController_1.default.create);
lessonRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(LessonValidation_1.updateLessonSchema), LessonController_1.default.update);
lessonRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), LessonController_1.default.delete);
exports.default = lessonRouter;
