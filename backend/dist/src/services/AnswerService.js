"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AnswerRepository_1 = __importDefault(require("../repositories/AnswerRepository"));
const QuestionRepository_1 = __importDefault(require("../repositories/QuestionRepository"));
const QuizRepository_1 = __importDefault(require("../repositories/QuizRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class AnswerService {
    async findAll() {
        const answers = await AnswerRepository_1.default.findAll();
        return answers;
    }
    async findById(id) {
        const answer = await AnswerRepository_1.default.findById(id);
        if (!answer) {
            throw new ApiError_1.default(404, "Answer not found");
        }
        return answer;
    }
    async create(data) {
        const existedQuestion = await QuestionRepository_1.default.findById(data.questionId);
        if (!existedQuestion) {
            throw new ApiError_1.default(404, "Question not found");
        }
        const existedQuiz = await QuizRepository_1.default.findById(existedQuestion.quizId);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot create an answer in a published quiz");
        }
        const existedAnswer = await AnswerRepository_1.default.findByQuestionAndOrderIndex(data.questionId, data.orderIndex);
        if (existedAnswer) {
            throw new ApiError_1.default(409, "Answer order index already exists in this question");
        }
        if (existedQuestion.questionType === "SINGLE_CHOICE" &&
            data.isCorrect) {
            const answers = await AnswerRepository_1.default.findByQuestionId(data.questionId);
            const correctAnswerExists = answers.some(answer => answer.isCorrect);
            if (correctAnswerExists) {
                throw new ApiError_1.default(409, "SINGLE_CHOICE question can only have one correct answer");
            }
        }
        return await AnswerRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedAnswer = await AnswerRepository_1.default.findById(id);
        if (!existedAnswer) {
            throw new ApiError_1.default(404, "Answer not found");
        }
        const question = await QuestionRepository_1.default.findById(existedAnswer.questionId);
        if (!question) {
            throw new ApiError_1.default(404, "Question not found");
        }
        const quiz = await QuizRepository_1.default.findById(question.quizId);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (quiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot update an answer in a published quiz");
        }
        if (data.orderIndex !== undefined) {
            const answerWithSameOrder = await AnswerRepository_1.default.findByQuestionAndOrderIndex(existedAnswer.questionId, data.orderIndex);
            if (answerWithSameOrder &&
                answerWithSameOrder.id !== existedAnswer.id) {
                throw new ApiError_1.default(409, "Answer order index already exists in this question");
            }
        }
        const finalIsCorrect = data.isCorrect ?? existedAnswer.isCorrect;
        if (question.questionType === "SINGLE_CHOICE" &&
            finalIsCorrect) {
            const answers = await AnswerRepository_1.default.findByQuestionId(question.id);
            const correctAnswerExists = answers.some(answer => answer.isCorrect &&
                answer.id !== existedAnswer.id);
            if (correctAnswerExists) {
                throw new ApiError_1.default(409, "SINGLE_CHOICE question can only have one correct answer");
            }
        }
        return await AnswerRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedAnswer = await AnswerRepository_1.default.findById(id);
        if (!existedAnswer) {
            throw new ApiError_1.default(404, "Answer not found");
        }
        const question = await QuestionRepository_1.default.findById(existedAnswer.questionId);
        if (!question) {
            throw new ApiError_1.default(404, "Question not found");
        }
        const quiz = await QuizRepository_1.default.findById(question.quizId);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (quiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot delete an answer in a published quiz");
        }
        return await AnswerRepository_1.default.delete(id);
    }
}
exports.default = new AnswerService();
