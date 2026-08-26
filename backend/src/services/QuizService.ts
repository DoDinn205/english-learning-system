import QuizRepository from "../repositories/QuizRepository";
import LessonRepository from "../repositories/LessonRepository";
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
    public async delete(id: string) {
        const existedQuiz = await QuizRepository.findById(id);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        return await QuizRepository.delete(id);
    }
}

export default new QuizService();