"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const StudentDashboardController_1 = __importDefault(require("../controllers/StudentDashboardController"));
const studentDashboardRouter = (0, express_1.Router)();
studentDashboardRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT"), StudentDashboardController_1.default.getDashboard);
exports.default = studentDashboardRouter;
