import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";

import ErrorMiddleware from "./middlewares/ErrorMiddleware";
import cEFRLevelRouter from "./routes/CEFRLevelRoute";
import rankRouter from "./routes/RankRoute";
import userRouter from "./routes/UserRoute";
import roleRouter from "./routes/RoleRoute";
import mediaRouter from "./routes/MediaRoute";
import courseRouter from "./routes/CourseRoute";
import moduleRouter from "./routes/ModuleRoute";
import lessonRouter from "./routes/LessonRoute";
import vocabularyRouter from "./routes/VocabularyRoute";
import grammarRouter from "./routes/GrammarRoute";
import quizRouter from "./routes/QuizRoute";
import questionRouter from "./routes/QuestionRoute";
import answerRouter from "./routes/AnswerRoute";
import authRouter from "./routes/AuthRoute";
import quizAttemptRouter from "./routes/QuizAttemptRoute";
import enrollmentRouter from "./routes/EnrollmentRoute";
import userLessonProgressRouter from "./routes/UserLessonProgressRoute";
import userVocabularyRouter from "./routes/UserVocabularyRoute";
import xpHistoryRouter from "./routes/XPHistoryRoute";
import adminDashboardRouter from "./routes/AdminDashboardRoute";
import studentDashboardRouter from "./routes/StudentDashboardRoute";
import studentCourseRouter from "./routes/StudentCourseRoute";
import studentLearningRouter from "./routes/StudentLearningRoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(
    "/uploads",
    express.static(
        path.join(process.cwd(), "uploads")
    )
);

app.use("/api/cefr-levels", cEFRLevelRouter);
app.use("/api/ranks", rankRouter);
app.use("/api/users", userRouter);
app.use("/api/roles", roleRouter);
app.use("/api/media", mediaRouter);
app.use("/api/courses", courseRouter);
app.use("/api/modules", moduleRouter);
app.use("/api/lessons", lessonRouter);
app.use("/api/vocabularies", vocabularyRouter);
app.use("/api/grammars", grammarRouter);
app.use("/api/quizzes", quizRouter);
app.use("/api/questions", questionRouter);
app.use("/api/answers", answerRouter);
app.use("/api/auth", authRouter);
app.use("/api/quiz-attempts", quizAttemptRouter);
app.use("/api/enrollments", enrollmentRouter);
app.use("/api/user-lesson-progress", userLessonProgressRouter);
app.use("/api/user-vocabularies", userVocabularyRouter);
app.use("/api/xp-histories", xpHistoryRouter);
app.use("/api/admin-dashboard", adminDashboardRouter);
app.use("/api/student-dashboard", studentDashboardRouter);
app.use("/api/student", studentCourseRouter);
app.use("/api/student", studentLearningRouter);


app.use(ErrorMiddleware);

export default app;