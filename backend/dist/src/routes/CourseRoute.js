"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const CourseValidation_1 = require("../validations/CourseValidation");
const CourseController_1 = __importDefault(require("../controllers/CourseController"));
const courseRouter = (0, express_1.Router)();
courseRouter.get("/", CourseController_1.default.getAll);
courseRouter.get("/:id", CourseController_1.default.getById);
courseRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(CourseValidation_1.createCourseSchema), CourseController_1.default.create);
courseRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(CourseValidation_1.updateCourseSchema), CourseController_1.default.update);
courseRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), CourseController_1.default.delete);
exports.default = courseRouter;
