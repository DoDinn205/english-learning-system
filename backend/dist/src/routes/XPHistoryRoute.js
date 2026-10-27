"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const XPHistoryController_1 = __importDefault(require("../controllers/XPHistoryController"));
const xpHistoryRouter = (0, express_1.Router)();
xpHistoryRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), XPHistoryController_1.default.getAll);
xpHistoryRouter.get("/my", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), XPHistoryController_1.default.getMyXPHistory);
exports.default = xpHistoryRouter;
