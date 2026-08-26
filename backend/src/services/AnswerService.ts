import AnswerRepository from "../repositories/AnswerRepository";
import QuestionRepository from "../repositories/QuestionRepository";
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
        if (data.questionId) {
            const existedQuestion = await QuestionRepository.findById(data.questionId);
            if (!existedQuestion) {
                throw new ApiError(
                    404,
                    "Question not found"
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
        return await AnswerRepository.update(
            id,
            data
        );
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