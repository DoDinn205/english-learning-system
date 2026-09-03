import { Router } from "express";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import UserVocabularyController from "../controllers/UserVocabularyController";

const userVocabularyRouter = Router();

userVocabularyRouter.get("/", Authenticate, Authorize("ADMIN"), UserVocabularyController.getAll);
userVocabularyRouter.get("/my", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController.getMyVocabularies);
userVocabularyRouter.post("/:vocabularyId/start", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController.start);
userVocabularyRouter.post("/:vocabularyId/master", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), UserVocabularyController.master);

export default userVocabularyRouter;