"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const GrammarValidation_1 = require("../validations/GrammarValidation");
const GrammarController_1 = __importDefault(require("../controllers/GrammarController"));
const grammarRouter = (0, express_1.Router)();
grammarRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), GrammarController_1.default.getAll);
grammarRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), GrammarController_1.default.getById);
grammarRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(GrammarValidation_1.createGrammarSchema), GrammarController_1.default.create);
grammarRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(GrammarValidation_1.updateGrammarSchema), GrammarController_1.default.update);
grammarRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), GrammarController_1.default.delete);
exports.default = grammarRouter;
