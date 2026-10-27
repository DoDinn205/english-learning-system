"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const QuizRepository_1 = __importDefault(require("../repositories/QuizRepository"));
const LessonRepository_1 = __importDefault(require("../repositories/LessonRepository"));
const QuestionRepository_1 = __importDefault(require("../repositories/QuestionRepository"));
const AnswerRepository_1 = __importDefault(require("../repositories/AnswerRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class QuizService {
    async findAll() {
        const quizzes = await QuizRepository_1.default.findAll();
        return quizzes;
    }
    async findById(id) {
        const quiz = await QuizRepository_1.default.findById(id);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        return quiz;
    }
    async findDetailById(id) {
        const quiz = await QuizRepository_1.default.findDetailById(id);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        return quiz;
    }
    async findStudentDetailById(id) {
        const quiz = await QuizRepository_1.default.findStudentDetailById(id);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        return quiz;
    }
    async create(data) {
        const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        return await QuizRepository_1.default.create(data);
    }
    async validateQuiz(id) {
        const quiz = await QuizRepository_1.default.findById(id);
        if (!quiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        const questions = await QuestionRepository_1.default.findByQuizId(id);
        if (questions.length === 0) {
            throw new ApiError_1.default(409, "Quiz must have at least one question");
        }
        for (const question of questions) {
            const answers = await AnswerRepository_1.default.findByQuestionId(question.id);
            if (answers.length === 0) {
                throw new ApiError_1.default(409, `Question "${question.content}" must have at least one answer`);
            }
            const correctAnswerCount = answers.filter(answer => answer.isCorrect).length;
            if (question.questionType === "SINGLE_CHOICE" &&
                correctAnswerCount !== 1) {
                throw new ApiError_1.default(409, `Question "${question.content}" must have exactly one correct answer`);
            }
            if (question.questionType === "MULTIPLE_CHOICE" &&
                correctAnswerCount < 1) {
                throw new ApiError_1.default(409, `Question "${question.content}" must have at least one correct answer`);
            }
        }
        return true;
    }
    async update(id, data) {
        const existedQuiz = await QuizRepository_1.default.findById(id);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot update a published quiz");
        }
        if (data.lessonId) {
            const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
            if (!existedLesson) {
                throw new ApiError_1.default(404, "Lesson not found");
            }
        }
        return await QuizRepository_1.default.update(id, data);
    }
    async publish(id) {
        const existedQuiz = await QuizRepository_1.default.findById(id);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Quiz is already published");
        }
        await this.validateQuiz(id);
        return await QuizRepository_1.default.publish(id);
    }
    async unpublish(id) {
        const existedQuiz = await QuizRepository_1.default.findById(id);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (!existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Quiz is already unpublished");
        }
        return await QuizRepository_1.default.unpublish(id);
    }
    async delete(id) {
        const existedQuiz = await QuizRepository_1.default.findById(id);
        if (!existedQuiz) {
            throw new ApiError_1.default(404, "Quiz not found");
        }
        if (existedQuiz.isPublished) {
            throw new ApiError_1.default(409, "Cannot delete a published quiz");
        }
        return await QuizRepository_1.default.delete(id);
    }
}
exports.default = new QuizService();
