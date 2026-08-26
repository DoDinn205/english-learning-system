import QuestionRepository from "../repositories/QuestionRepository";
import QuizRepository from "../repositories/QuizRepository";
import AnswerRepository from "../repositories/AnswerRepository";
import ApiError from "../common/ApiError";
import { QuestionData } from "../types/Question";

class QuestionService {
    public async findAll() {
        const questions = await QuestionRepository.findAll();
        return questions;
    }
    public async findById(id: string) {
        const question = await QuestionRepository.findById(id);
        if (!question) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        return question;
    }
    public async create(data: QuestionData) {
        const existedQuiz = await QuizRepository.findById(data.quizId);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (existedQuiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot create a question in a published quiz"
            );
        }
        const existedQuestion = await QuestionRepository.findByQuizAndOrderIndex(
            data.quizId,
            data.orderIndex
        );
        if (existedQuestion) {
            throw new ApiError(
                409,
                "Question order index already exists in this quiz"
            );
        }
        return await QuestionRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<QuestionData>
    ) {
        const existedQuestion = await QuestionRepository.findById(id);
        if (!existedQuestion) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        const currentQuiz = await QuizRepository.findById(existedQuestion.quizId);
        if (!currentQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (currentQuiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot update a question in a published quiz"
            );
        }
        if (data.quizId) {
            const targetQuiz = await QuizRepository.findById(data.quizId);
            if (!targetQuiz) {
                throw new ApiError(
                    404,
                    "Quiz not found"
                );
            }
            if (targetQuiz.isPublished) {
                throw new ApiError(
                    409,
                    "Cannot move a question to a published quiz"
                );
            }
        }
        if (
            data.quizId ||
            data.orderIndex !== undefined
        ) {
            const quizId = data.quizId ?? existedQuestion.quizId;
            const orderIndex = data.orderIndex ?? existedQuestion.orderIndex;
            const questionWithSameOrder = await QuestionRepository.findByQuizAndOrderIndex(
                quizId,
                orderIndex
            );
            if (
                questionWithSameOrder &&
                questionWithSameOrder.id !== existedQuestion.id
            ) {
                throw new ApiError(
                    409,
                    "Question order index already exists in this quiz"
                );
            }
        }
        if (data.questionType) {
            const answers = await AnswerRepository.findByQuestionId(id);
            const correctAnswerCount = answers.filter(answer => answer.isCorrect).length;
            if (
                data.questionType === "SINGLE_CHOICE" &&
                correctAnswerCount > 1
            ) {
                throw new ApiError(
                    409,
                    "Cannot change question to SINGLE_CHOICE because it has multiple correct answers"
                );
            }
        }
        return await QuestionRepository.update(
            id,
            data
        );
    }
    public async delete(id: string) {
        const existedQuestion = await QuestionRepository.findById(id);
        if (!existedQuestion) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        const existedQuiz = await QuizRepository.findById(existedQuestion.quizId);
        if (!existedQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (existedQuiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot delete a question in a published quiz"
            );
        }
        return await QuestionRepository.delete(id);
    }
}

export default new QuestionService();