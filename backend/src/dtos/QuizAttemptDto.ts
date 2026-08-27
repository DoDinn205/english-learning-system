export interface StartQuizAttemptDto {
    quizId: string;
}
export interface SubmitQuizAnswerDto {
    questionId: string;
    answerIds: string[];
}
export interface SubmitQuizAttemptDto {
    answers: SubmitQuizAnswerDto[];
}