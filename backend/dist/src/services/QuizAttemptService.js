"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const QuizAttemptRepository_1 = __importDefault(require("../repositories/QuizAttemptRepository"));
const QuizRepository_1 = __importDefault(require("../repositories/QuizRepository"));
const XPHistoryService_1 = __importDefault(require("./XPHistoryService"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class QuizAttemptService {
    async findAll() {
        return await QuizAttemptRepository_1.default.findAll();
    }
    async start(userId, quizId) {
        const quiz = await QuizRepository_1.default.findById(quizId);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (!quiz.isPublished) {
            throw new ApiError_1.default(409, "Quiz is not published");
        }
        const unsubmittedAttempt = await QuizAttemptRepository_1.default.findUnsubmittedByUserAndQuiz(userId, quizId);
        if (unsubmittedAttempt) {
            return unsubmittedAttempt;
        }
        const latestAttempt = await QuizAttemptRepository_1.default.findLatestByUserAndQuiz(userId, quizId);
        const attemptNumber = latestAttempt
            ? latestAttempt.attemptNumber + 1
            : 1;
        return await QuizAttemptRepository_1.default.create({
            userId,
            quizId,
            score: 0,
            attemptNumber
        });
    }
    async submit(userId, attemptId, data) {
        const attempt = await QuizAttemptRepository_1.default.findByIdAndUser(attemptId, userId);
        if (!attempt) {
            throw new ApiError_1.default(404, "Quiz attempt not found");
        }
        if (attempt.submittedAt) {
            throw new ApiError_1.default(409, "Quiz attempt has already been submitted");
        }
        const quiz = await QuizRepository_1.default.findDetailById(attempt.quizId);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        let correctQuestionCount = 0;
        for (const submittedAnswer of data.answers) {
            const question = quiz.questions.find(question => question.id === submittedAnswer.questionId);
            if (!question) {
                throw new ApiError_1.default(400, "Question does not belong to this quiz");
            }
            const selectedAnswers = question.answers.filter(answer => submittedAnswer.answerIds.includes(answer.id));
            if (selectedAnswers.length !== submittedAnswer.answerIds.length) {
                throw new ApiError_1.default(400, "Invalid answer for this question");
            }
            if (question.questionType === "SINGLE_CHOICE" &&
                submittedAnswer.answerIds.length !== 1) {
                throw new ApiError_1.default(400, "SINGLE_CHOICE question must have exactly one answer");
            }
            const attemptAnswer = await QuizAttemptRepository_1.default.createAttemptAnswer(attempt.id, question.id);
            for (const selectedAnswer of selectedAnswers) {
                await QuizAttemptRepository_1.default.createSelectedAnswer(attemptAnswer.id, selectedAnswer.id);
            }
            const correctAnswerIds = question.answers
                .filter(answer => answer.isCorrect)
                .map(answer => answer.id);
            const selectedAnswerIds = submittedAnswer.answerIds;
            const isCorrect = correctAnswerIds.length === selectedAnswerIds.length &&
                correctAnswerIds.every(answerId => selectedAnswerIds.includes(answerId));
            if (isCorrect) {
                correctQuestionCount++;
            }
        }
        const totalQuestions = quiz.questions.length;
        const score = totalQuestions > 0 ? Math.round((correctQuestionCount / totalQuestions) * 100) : 0;
        const submittedAttempt = await QuizAttemptRepository_1.default.submit(attempt.id, score);
        if (score >= quiz.passingScore) {
            await XPHistoryService_1.default.rewardQuizXP(userId, attempt.quizId);
        }
        return submittedAttempt;
    }
    async getResult(userId, attemptId) {
        const attempt = await QuizAttemptRepository_1.default.findDetailByIdAndUser(attemptId, userId);
        if (!attempt) {
            throw new ApiError_1.default(404, "Quiz attempt not found");
        }
        if (!attempt.submittedAt) {
            throw new ApiError_1.default(409, "Quiz attempt has not been submitted yet");
        }
        const totalQuestions = attempt.attemptAnswers.length;
        let correctQuestionCount = 0;
        const questions = attempt.attemptAnswers.map(attemptAnswer => {
            const correctAnswerIds = attemptAnswer.question.answers
                .filter(answer => answer.isCorrect)
                .map(answer => answer.id);
            const selectedAnswerIds = attemptAnswer.selectedAnswers
                .map(selectedAnswer => selectedAnswer.answerId);
            const isCorrect = correctAnswerIds.length === selectedAnswerIds.length &&
                correctAnswerIds.every(answerId => selectedAnswerIds.includes(answerId));
            if (isCorrect) {
                correctQuestionCount++;
            }
            return {
                questionId: attemptAnswer.question.id,
                question: attemptAnswer.question.content,
                questionType: attemptAnswer.question.questionType,
                explanation: attemptAnswer.question.explanation,
                selectedAnswers: attemptAnswer.selectedAnswers.map(selectedAnswer => ({
                    id: selectedAnswer.answer.id,
                    content: selectedAnswer.answer.content
                })),
                correctAnswers: attemptAnswer.question.answers
                    .filter(answer => answer.isCorrect)
                    .map(answer => ({
                    id: answer.id,
                    content: answer.content
                })),
                isCorrect
            };
        });
        const passingScore = attempt.quiz.passingScore;
        const passed = attempt.score >= passingScore;
        return {
            id: attempt.id,
            quizId: attempt.quizId,
            score: attempt.score,
            attemptNumber: attempt.attemptNumber,
            passingScore,
            passed,
            totalQuestions,
            correctQuestionCount,
            startedAt: attempt.startedAt,
            submittedAt: attempt.submittedAt,
            questions
        };
    }
    async getDetail(attemptId) {
        const attempt = await QuizAttemptRepository_1.default.findDetailById(attemptId);
        if (!attempt) {
            throw new ApiError_1.default(404, "Quiz attempt not found");
        }
        if (!attempt.submittedAt) {
            throw new ApiError_1.default(409, "Quiz attempt has not been submitted yet");
        }
        return {
            id: attempt.id,
            user: attempt.user,
            quiz: attempt.quiz,
            score: attempt.score,
            attemptNumber: attempt.attemptNumber,
            startedAt: attempt.startedAt,
            submittedAt: attempt.submittedAt,
            questions: attempt.attemptAnswers.map(attemptAnswer => {
                const correctAnswerIds = attemptAnswer.question.answers
                    .filter(answer => answer.isCorrect)
                    .map(answer => answer.id);
                const selectedAnswerIds = attemptAnswer.selectedAnswers
                    .map(selectedAnswer => selectedAnswer.answerId);
                const isCorrect = correctAnswerIds.length ===
                    selectedAnswerIds.length &&
                    correctAnswerIds.every(answerId => selectedAnswerIds.includes(answerId));
                return {
                    questionId: attemptAnswer.question.id,
                    question: attemptAnswer.question.content,
                    selectedAnswers: attemptAnswer.selectedAnswers.map(selectedAnswer => ({
                        id: selectedAnswer.answer.id,
                        content: selectedAnswer.answer.content
                    })),
                    correctAnswers: attemptAnswer.question.answers
                        .filter(answer => answer.isCorrect)
                        .map(answer => ({
                        id: answer.id,
                        content: answer.content
                    })),
                    isCorrect
                };
            })
        };
    }
    async getHistory(userId) {
        const attempts = await QuizAttemptRepository_1.default.findAllByUser(userId);
        return attempts;
    }
}
exports.default = new QuizAttemptService();
