"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const CEFRLevelValidation_1 = require("../validations/CEFRLevelValidation");
const CEFRLevelController_1 = __importDefault(require("../controllers/CEFRLevelController"));
const cEFRLevelRouter = (0, express_1.Router)();
cEFRLevelRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), CEFRLevelController_1.default.getAll);
cEFRLevelRouter.get("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), CEFRLevelController_1.default.getById);
cEFRLevelRouter.post("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(CEFRLevelValidation_1.createCEFRLevelSchema), CEFRLevelController_1.default.create);
cEFRLevelRouter.put("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), (0, ValidationMiddleware_1.default)(CEFRLevelValidation_1.updateCEFRLevelSchema), CEFRLevelController_1.default.update);
cEFRLevelRouter.delete("/:id", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("LECTURER", "ADMIN"), CEFRLevelController_1.default.delete);
exports.default = cEFRLevelRouter;
