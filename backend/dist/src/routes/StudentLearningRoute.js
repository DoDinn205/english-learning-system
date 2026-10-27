"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const StudentLearningController_1 = __importDefault(require("../controllers/StudentLearningController"));
const studentLearningRouter = (0, express_1.Router)();
studentLearningRouter.get("/courses/:courseId/learning", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT"), StudentLearningController_1.default.getCourseLearning);
exports.default = studentLearningRouter;
