"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const UserVocabularyController_1 = __importDefault(require("../controllers/UserVocabularyController"));
const userVocabularyRouter = (0, express_1.Router)();
userVocabularyRouter.get("/", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("ADMIN"), UserVocabularyController_1.default.getAll);
userVocabularyRouter.get("/my", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController_1.default.getMyVocabularies);
userVocabularyRouter.post("/:vocabularyId/start", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController_1.default.start);
userVocabularyRouter.post("/:vocabularyId/master", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController_1.default.master);
exports.default = userVocabularyRouter;
