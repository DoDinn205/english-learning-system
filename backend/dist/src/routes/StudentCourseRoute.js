"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const StudentCourseController_1 = __importDefault(require("../controllers/StudentCourseController"));
const studentCourseRouter = (0, express_1.Router)();
studentCourseRouter.get("/courses", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT"), StudentCourseController_1.default.getMyCourses);
studentCourseRouter.get("/courses/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT"), StudentCourseController_1.default.getById);
exports.default = studentCourseRouter;
