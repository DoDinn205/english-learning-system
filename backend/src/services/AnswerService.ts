import AnswerRepository from "../repositories/AnswerRepository";
import QuestionRepository from "../repositories/QuestionRepository";
import QuizRepository from "../repositories/QuizRepository";
import ApiError from "../common/ApiError";
import { AnswerData, UpdateAnswerData } from "../types/Answer";

class AnswerService {
    public async findAll() {
        const answers = await AnswerRepository.findAll();
        return answers;
    }
    public async findById(id: string) {
        const answer = await AnswerRepository.findById(id);
        if (!answer) {
            throw new ApiError(
                404,
                "Answer not found"
            );
        }
        return answer;
    }
    public async create(data: AnswerData) {
        const existedQuestion = await QuestionRepository.findById(data.questionId);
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
                "Cannot create an answer in a published quiz"
            );
        }
        const existedAnswer = await AnswerRepository.findByQuestionAndOrderIndex(
            data.questionId,
            data.orderIndex
        );
        if (existedAnswer) {
            throw new ApiError(
                409,
                "Answer order index already exists in this question"
            );
        }
        if (
            existedQuestion.questionType === "SINGLE_CHOICE" &&
            data.isCorrect
        ) {
            const answers = await AnswerRepository.findByQuestionId(data.questionId);
            const correctAnswerExists = answers.some(answer => answer.isCorrect);
            if (correctAnswerExists) {
                throw new ApiError(
                    409,
                    "SINGLE_CHOICE question can only have one correct answer"
                );
            }
        }
        return await AnswerRepository.create(data);
    }
    public async update(
        id: string,
        data: UpdateAnswerData
    ) {
        const existedAnswer = await AnswerRepository.findById(id);
        if (!existedAnswer) {
            throw new ApiError(
                404,
                "Answer not found"
            );
        }
        const question = await QuestionRepository.findById(existedAnswer.questionId);
        if (!question) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        const quiz = await QuizRepository.findById(question.quizId);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (quiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot update an answer in a published quiz"
            );
        }
        if (data.orderIndex !== undefined) {
            const answerWithSameOrder = await AnswerRepository.findByQuestionAndOrderIndex(
                existedAnswer.questionId,
                data.orderIndex
            );
            if (
                answerWithSameOrder &&
                answerWithSameOrder.id !== existedAnswer.id
            ) {
                throw new ApiError(
                    409,
                    "Answer order index already exists in this question"
                );
            }
        }
        const finalIsCorrect = data.isCorrect ?? existedAnswer.isCorrect;
        if (
            question.questionType === "SINGLE_CHOICE" &&
            finalIsCorrect
        ) {
            const answers = await AnswerRepository.findByQuestionId(question.id);
            const correctAnswerExists = answers.some(
                answer => answer.isCorrect &&
                    answer.id !== existedAnswer.id
            );
            if (correctAnswerExists) {
                throw new ApiError(
                    409,
                    "SINGLE_CHOICE question can only have one correct answer"
                );
            }
        }
        return await AnswerRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedAnswer = await AnswerRepository.findById(id);
        if (!existedAnswer) {
            throw new ApiError(
                404,
                "Answer not found"
            );
        }
        const question = await QuestionRepository.findById(
            existedAnswer.questionId
        );
        if (!question) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        const quiz = await QuizRepository.findById(
            question.quizId
        );
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (quiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot delete an answer in a published quiz"
            );
        }
        return await AnswerRepository.delete(id);
    }
}

export default new AnswerService();