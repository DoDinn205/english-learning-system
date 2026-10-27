"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const QuestionValidation_1 = require("../validations/QuestionValidation");
const QuestionController_1 = __importDefault(require("../controllers/QuestionController"));
const questionRouter = (0, express_1.Router)();
questionRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), QuestionController_1.default.getAll);
questionRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), QuestionController_1.default.getById);
questionRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(QuestionValidation_1.createQuestionSchema), QuestionController_1.default.create);
questionRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(QuestionValidation_1.updateQuestionSchema), QuestionController_1.default.update);
questionRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), QuestionController_1.default.delete);
exports.default = questionRouter;
