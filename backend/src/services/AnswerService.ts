import AnswerRepository from "../repositories/AnswerRepository";
import QuestionRepository from "../repositories/QuestionRepository";
import QuizRepository from "../repositories/QuizRepository";
import ApiError from "../common/ApiError";
import { AnswerData } from "../types/Answer";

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
        data: Partial<AnswerData>
    ) {
        const existedAnswer = await AnswerRepository.findById(id);
        if (!existedAnswer) {
            throw new ApiError(
                404,
                "Answer not found"
            );
        }
        const currentQuestion = await QuestionRepository.findById(existedAnswer.questionId);
        if (!currentQuestion) {
            throw new ApiError(
                404,
                "Question not found"
            );
        }
        const currentQuiz = await QuizRepository.findById(currentQuestion.quizId);
        if (!currentQuiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (currentQuiz.isPublished) {
            throw new ApiError(
                409,
                "Cannot update an answer in a published quiz"
            );
        }
        let targetQuestion = currentQuestion;
        if (data.questionId) {
            const existedQuestion = await QuestionRepository.findById(data.questionId);
            if (!existedQuestion) {
                throw new ApiError(
                    404,
                    "Question not found"
                );
            }
            targetQuestion = existedQuestion;
            const targetQuiz = await QuizRepository.findById(targetQuestion.quizId);
            if (!targetQuiz) {
                throw new ApiError(
                    404,
                    "Quiz not found"
                );
            }
            if (targetQuiz.isPublished) {
                throw new ApiError(
                    409,
                    "Cannot move an answer to a published quiz"
                );
            }
        }
        if (
            data.questionId ||
            data.orderIndex !== undefined
        ) {
            const questionId = data.questionId ?? existedAnswer.questionId;
            const orderIndex = data.orderIndex ?? existedAnswer.orderIndex;
            const answerWithSameOrder = await AnswerRepository.findByQuestionAndOrderIndex(
                questionId,
                orderIndex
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
            targetQuestion.questionType === "SINGLE_CHOICE" &&
            finalIsCorrect
        ) {
            const answers = await AnswerRepository.findByQuestionId(targetQuestion.id);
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
        return await AnswerRepository.delete(id);
    }
}

export default new AnswerService();