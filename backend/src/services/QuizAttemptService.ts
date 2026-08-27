import QuizAttemptRepository from "../repositories/QuizAttemptRepository";
import QuizRepository from "../repositories/QuizRepository";
import ApiError from "../common/ApiError";

class QuizAttemptService {
    public async start(
        userId: string,
        quizId: string
    ) {
        const quiz = await QuizRepository.findById(quizId);
        if (!quiz) {
            throw new ApiError(
                404,
                "Quiz not found"
            );
        }
        if (!quiz.isPublished) {
            throw new ApiError(
                409,
                "Quiz is not published"
            );
        }
        const unsubmittedAttempt = await QuizAttemptRepository.findUnsubmittedByUserAndQuiz(userId, quizId);
        if (unsubmittedAttempt) {
            return unsubmittedAttempt;
        }
        const latestAttempt = await QuizAttemptRepository.findLatestByUserAndQuiz(
            userId,
            quizId
        );
        const attemptNumber = latestAttempt
            ? latestAttempt.attemptNumber + 1
            : 1;
        return await QuizAttemptRepository.create({
            userId,
            quizId,
            score: 0,
            attemptNumber
        });
    }
}

export default new QuizAttemptService();