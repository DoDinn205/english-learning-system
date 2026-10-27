"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const QuizAttemptValidation_1 = require("../validations/QuizAttemptValidation");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const QuizAttemptController_1 = __importDefault(require("../controllers/QuizAttemptController"));
const quizAttemptRouter = (0, express_1.Router)();
quizAttemptRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), QuizAttemptController_1.default.getAll);
quizAttemptRouter.post("/start", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(QuizAttemptValidation_1.startQuizAttemptSchema), QuizAttemptController_1.default.start);
quizAttemptRouter.get("/history", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), QuizAttemptController_1.default.getHistory);
quizAttemptRouter.post("/:id/submit", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(QuizAttemptValidation_1.submitQuizAttemptSchema), QuizAttemptController_1.default.submit);
quizAttemptRouter.get("/admin/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), QuizAttemptController_1.default.getDetail);
quizAttemptRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), QuizAttemptController_1.default.getResult);
exports.default = quizAttemptRouter;
