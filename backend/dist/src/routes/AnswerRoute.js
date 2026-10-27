"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const AnswerValidation_1 = require("../validations/AnswerValidation");
const AnswerController_1 = __importDefault(require("../controllers/AnswerController"));
const answerRouter = (0, express_1.Router)();
answerRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), AnswerController_1.default.getAll);
answerRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), AnswerController_1.default.getById);
answerRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(AnswerValidation_1.createAnswerSchema), AnswerController_1.default.create);
answerRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(AnswerValidation_1.updateAnswerSchema), AnswerController_1.default.update);
answerRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), AnswerController_1.default.delete);
exports.default = answerRouter;
