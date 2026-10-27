"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const UserLessonProgressController_1 = __importDefault(require("../controllers/UserLessonProgressController"));
const userLessonProgressRouter = (0, express_1.Router)();
userLessonProgressRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), UserLessonProgressController_1.default.getAll);
userLessonProgressRouter.get("/my", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController_1.default.getMyProgress);
userLessonProgressRouter.post("/:lessonId/start", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController_1.default.start);
userLessonProgressRouter.post("/:lessonId/complete", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserLessonProgressController_1.default.complete);
exports.default = userLessonProgressRouter;
