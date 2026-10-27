"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const QuestionRepository_1 = __importDefault(require("../repositories/QuestionRepository"));
const QuizRepository_1 = __importDefault(require("../repositories/QuizRepository"));
const AnswerRepository_1 = __importDefault(require("../repositories/AnswerRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class QuestionService {
    async findAll() {
        const questions = await QuestionRepository_1.default.findAll();
        return questions;
    }
    async findById(id) {
        const question = await QuestionRepository_1.default.findById(id);
        if (!question) {
            throw new ApiError_1.default(404, "Question not found");
        }
        return question;
    }
    async create(data) {
        const existedQuiz = await QuizRepository_1.default.findById(data.quizId);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot create a question in a published quiz");
        }
        const existedQuestion = await QuestionRepository_1.default.findByQuizAndOrderIndex(data.quizId, data.orderIndex);
        if (existedQuestion) {
            throw new ApiError_1.default(409, "Question order index already exists in this quiz");
        }
        return await QuestionRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedQuestion = await QuestionRepository_1.default.findById(id);
        if (!existedQuestion) {
            throw new ApiError_1.default(404, "Question not found");
        }
        const currentQuiz = await QuizRepository_1.default.findById(existedQuestion.quizId);
        if (!currentQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (currentQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot update a question in a published quiz");
        }
        if (data.quizId) {
            const targetQuiz = await QuizRepository_1.default.findById(data.quizId);
            if (!targetQuiz) {
                throw new ApiError_1.default(404, "Quiz not found");
            }
            if (targetQuiz.isPublished) {
                throw new ApiError_1.default(409, "Cannot move a question to a published quiz");
            }
        }
        if (data.quizId ||
            data.orderIndex !== undefined) {
            const quizId = data.quizId ?? existedQuestion.quizId;
            const orderIndex = data.orderIndex ?? existedQuestion.orderIndex;
            const questionWithSameOrder = await QuestionRepository_1.default.findByQuizAndOrderIndex(quizId, orderIndex);
            if (questionWithSameOrder &&
                questionWithSameOrder.id !== existedQuestion.id) {
                throw new ApiError_1.default(409, "Question order index already exists in this quiz");
            }
        }
        if (data.questionType) {
            const answers = await AnswerRepository_1.default.findByQuestionId(id);
            const correctAnswerCount = answers.filter(answer => answer.isCorrect).length;
            if (data.questionType === "SINGLE_CHOICE" &&
                correctAnswerCount > 1) {
                throw new ApiError_1.default(409, "Cannot change question to SINGLE_CHOICE because it has multiple correct answers");
            }
        }
        return await QuestionRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedQuestion = await QuestionRepository_1.default.findById(id);
        if (!existedQuestion) {
            throw new ApiError_1.default(404, "Question not found");
        }
        const existedQuiz = await QuizRepository_1.default.findById(existedQuestion.quizId);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot delete a question in a published quiz");
        }
        return await QuestionRepository_1.default.delete(id);
    }
}
exports.default = new QuestionService();
