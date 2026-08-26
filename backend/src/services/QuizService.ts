import QuizRepository from "../repositories/QuizRepository";
import LessonRepository from "../repositories/LessonRepository";
import QuestionRepository from "../repositories/QuestionRepository";
import AnswerRepository from "../repositories/AnswerRepository";
import ApiError from "../common/ApiError";
import { QuizData } from "../types/Quiz";

class QuizService {
    public async findAll() {
        const quizzes = await QuizRepository.findAll();
        return quizzes;
    }
    public async findById(id: string) {
        const quiz = await QuizRepository.findById(id);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        return quiz;
    }
    public async findDetailById(id: string) {
        const quiz = await QuizRepository.findDetailById(id);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        return quiz;
    }
    public async findStudentDetailById(id: string) {
        const quiz = await QuizRepository.findStudentDetailById(id);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        return quiz;
    }
    public async create(data: QuizData) {
        const existedLesson = await LessonRepository.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        return await QuizRepository.create(data);
    }
    public async validateQuiz(id: string) {
        const quiz = await QuizRepository.findById(id);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        const questions = await QuestionRepository.findByQuizId(id);
        if (questions.length === 0) {
            throw new ApiError(
                409,
                "Quiz must have at least one question"
            );
        }
        for (const question of questions) {
            const answers = await AnswerRepository.findByQuestionId(question.id);
            if (answers.length === 0) {
                throw new ApiError(
                    409,
                    `Question "${question.content}" must have at least one answer`
                );
            }
            const correctAnswerCount = answers.filter(answer => answer.isCorrect).length;
            if (
                question.questionType === "SINGLE_CHOICE" &&
                correctAnswerCount !== 1
            ) {
                throw new ApiError(
                    409,
                    `Question "${question.content}" must have exactly one correct answer`
                );
            }
            if (
                question.questionType === "MULTIPLE_CHOICE" &&
                correctAnswerCount < 1
            ) {
                throw new ApiError(
                    409,
                    `Question "${question.content}" must have at least one correct answer`
                );
            }
        }
        return true;
    }
    public async update(
        id: string,
        data: Partial<QuizData>
    ) {
        const existedQuiz = await QuizRepository.findById(id);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (existedQuiz.isPublished) {
            throw new ApiError(409,
                "Cannot update a published quiz"
            );
        }
        if (data.lessonId) {
            const existedLesson = await LessonRepository.findById(data.lessonId);
            if (!existedLesson) {
                throw new ApiError(
                    404,
                    "Lesson not found"
                );
            }
        }
        return await QuizRepository.update(id, data);
    }
    public async publish(id: string) {
        const existedQuiz = await QuizRepository.findById(id);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (existedQuiz.isPublished) {
            throw new ApiError(
                409,
                "Quiz is already published"
            );
        }
        await this.validateQuiz(id);
        return await QuizRepository.publish(id);
    }
    public async unpublish(id: string) {
        const existedQuiz = await QuizRepository.findById(id);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (!existedQuiz.isPublished) {
            throw new ApiError(
                409,
                "Quiz is already unpublished"
            );
        }
        return await QuizRepository.unpublish(id);
    }
    public async delete(id: string) {
        const existedQuiz = await QuizRepository.findById(id);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (existedQuiz.isPublished) {
            throw new ApiError(409,
                "Cannot delete a published quiz"
            );
        }
        return await QuizRepository.delete(id);
    }
}

export default new QuizService();