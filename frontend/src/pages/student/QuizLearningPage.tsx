import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
    getStudentQuiz,
    startQuizAttempt,
    submitQuizAttempt,
    getQuizResult,
    type StudentQuiz,
    type QuizResult
} from "../../api/quizLearning.api";
import "../../styles/studentLearning.css";

function QuizLearningPage() {
    const { quizId } = useParams<{ quizId: string }>();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState<StudentQuiz | null>(null);
    const [attemptId, setAttemptId] = useState<string | null>(null);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string[]>>({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [started, setStarted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [result, setResult] = useState<QuizResult | null>(null);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    useEffect(() => {
        if (quizId) {
            fetchQuiz();
        }
    }, [quizId]);

    useEffect(() => {
        if (!started || result) {
            return;
        }
        const timer = window.setInterval(() => {
            setElapsedSeconds((previous) => previous + 1);
        }, 1000);
        return () => {
            window.clearInterval(timer);
        };
    }, [started, result]);

    const fetchQuiz = async () => {
        if (!quizId) {
            return;
        }
        try {
            setLoading(true);
            setError("");
            const data = await getStudentQuiz(quizId);
            setQuiz(data);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load quiz"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleStartQuiz = async () => {
        if (!quizId) {
            return;
        }
        try {
            setError("");
            const attempt = await startQuizAttempt(quizId);
            setAttemptId(attempt.id);
            setStarted(true);
            setElapsedSeconds(0);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to start quiz"
                );
            } else {
                setError("Something went wrong");
            }
        }
    };

    const handleAnswerChange = (
        questionId: string,
        answerId: string,
        questionType: "SINGLE_CHOICE" | "MULTIPLE_CHOICE"
    ) => {
        if (questionType === "SINGLE_CHOICE") {
            setSelectedAnswers((previous) => ({
                ...previous,
                [questionId]: [answerId]
            }));
            return;
        }
        setSelectedAnswers((previous) => {
            const currentAnswers = previous[questionId] || [];
            const isSelected = currentAnswers.includes(answerId);
            return {
                ...previous,
                [questionId]: isSelected
                    ? currentAnswers.filter(
                        (id) => id !== answerId
                    )
                    : [...currentAnswers, answerId]
            };
        });
    };

    const handleSubmitQuiz = async () => {
        if (!attemptId || !quiz) {
            return;
        }
        try {
            setSubmitting(true);
            setError("");
            const answers = quiz.questions
                .filter(
                    (question) =>
                        selectedAnswers[question.id] &&
                        selectedAnswers[question.id].length > 0
                )
                .map((question) => ({
                    questionId: question.id,
                    answerIds: selectedAnswers[question.id]
                }));
            await submitQuizAttempt(
                attemptId,
                answers
            );
            const quizResult = await getQuizResult(attemptId);
            setResult(quizResult);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to submit quiz"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor(
            (seconds % 3600) / 60
        );
        const remainingSeconds = seconds % 60;
        if (hours > 0) {
            return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
        }
        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    };

    if (loading) {
        return (
            <div className="learning-page-state">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
                <p>Loading quiz...</p>
            </div>
        );
    }

    if (error && !quiz) {
        return (
            <div className="learning-page-state learning-page-error">
                <i className="bi bi-exclamation-triangle"></i>
                <h3>Unable to Load Quiz</h3>
                <p>{error}</p>
                <button
                    className="btn btn-primary"
                    onClick={fetchQuiz}
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!quiz) {
        return null;
    }

    if (result) {
        return (
            <div className="quiz-learning-page">
                <div className="quiz-result-container">
                    <div
                        className={`quiz-result-header ${result.passed
                                ? "quiz-result-passed"
                                : "quiz-result-failed"
                            }`}
                    >
                        <div className="quiz-result-icon">
                            <i
                                className={
                                    result.passed
                                        ? "bi bi-check-circle-fill"
                                        : "bi bi-x-circle-fill"
                                }
                            ></i>
                        </div>
                        <span>
                            {result.passed
                                ? "Quiz Passed"
                                : "Quiz Not Passed"}
                        </span>
                        <h1>
                            {result.score}%
                        </h1>
                        <p>
                            Passing score: {result.passingScore}%
                        </p>
                    </div>
                    <div className="quiz-result-summary">
                        <div className="quiz-summary-item">
                            <span>Total Questions</span>
                            <strong>
                                {result.totalQuestions}
                            </strong>
                        </div>
                        <div className="quiz-summary-item">
                            <span>Correct Answers</span>
                            <strong>
                                {result.correctQuestionCount}
                            </strong>
                        </div>
                        <div className="quiz-summary-item">
                            <span>Attempt</span>
                            <strong>
                                #{result.attemptNumber}
                            </strong>
                        </div>
                    </div>
                    <div className="quiz-result-review">
                        <h2>Review Your Answers</h2>
                        {result.questions.map(
                            (question, index) => (
                                <div
                                    className={`quiz-review-question ${question.isCorrect
                                            ? "correct"
                                            : "incorrect"
                                        }`}
                                    key={question.questionId}
                                >
                                    <div className="quiz-review-question-header">
                                        <span>
                                            Question {index + 1}
                                        </span>
                                        <i
                                            className={
                                                question.isCorrect
                                                    ? "bi bi-check-circle-fill"
                                                    : "bi bi-x-circle-fill"
                                            }
                                        ></i>
                                    </div>
                                    <h3>
                                        {question.question}
                                    </h3>
                                    <div className="quiz-review-answer-group">
                                        <span>Your Answer</span>
                                        {question.selectedAnswers.length > 0 ? (
                                            question.selectedAnswers.map(
                                                (answer) => (
                                                    <p
                                                        key={answer.id}
                                                    >
                                                        {answer.content}
                                                    </p>
                                                )
                                            )
                                        ) : (
                                            <p>
                                                No answer
                                            </p>
                                        )}
                                    </div>
                                    {!question.isCorrect && (
                                        <div className="quiz-review-answer-group correct-answer">
                                            <span>
                                                Correct Answer
                                            </span>
                                            {question.correctAnswers.map(
                                                (answer) => (
                                                    <p
                                                        key={answer.id}
                                                    >
                                                        {answer.content}
                                                    </p>
                                                )
                                            )}
                                        </div>
                                    )}
                                    {question.explanation && (
                                        <div className="quiz-review-explanation">
                                            <strong>
                                                Explanation:
                                            </strong>
                                            <p>
                                                {question.explanation}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )
                        )}
                    </div>
                    <div className="quiz-result-actions">
                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => navigate(-1)}
                        >
                            <i className="bi bi-arrow-left"></i>
                            Back to Learning
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!started) {
        return (
            <div className="quiz-learning-page">
                <div className="quiz-introduction">
                    <div className="quiz-introduction-icon">
                        <i className="bi bi-patch-question-fill"></i>
                    </div>
                    <span className="quiz-learning-label">
                        QUIZ
                    </span>
                    <h1>{quiz.title}</h1>
                    {quiz.description && (
                        <p className="quiz-learning-description">
                            {quiz.description}
                        </p>
                    )}
                    <div className="quiz-learning-info">
                        <div>
                            <i className="bi bi-list-check"></i>
                            <span>
                                {quiz.questions.length} Questions
                            </span>
                        </div>
                        <div>
                            <i className="bi bi-trophy"></i>
                            <span>
                                Passing Score: {quiz.passingScore}%
                            </span>
                        </div>
                    </div>
                    {error && (
                        <div className="quiz-inline-error">
                            <i className="bi bi-exclamation-circle"></i>
                            {error}
                        </div>
                    )}
                    <button
                        className="start-quiz-btn"
                        onClick={handleStartQuiz}
                    >
                        <i className="bi bi-play-fill"></i>
                        Start Quiz
                    </button>
                    <button
                        className="btn-back-learning"
                        onClick={() => navigate(-1)}
                    >
                        Back to Learning
                    </button>
                </div>
            </div>
        );
    }

    const currentQuestion =
        quiz.questions[currentQuestionIndex];

    if (!currentQuestion) {
        return null;
    }

    const answeredCount = Object.values(
        selectedAnswers
    ).filter(
        (answers) => answers.length > 0
    ).length;

    return (
        <div className="quiz-learning-page">
            <div className="quiz-learning-container">
                <div className="quiz-learning-header">
                    <div>
                        <span className="quiz-learning-label">
                            QUIZ
                        </span>
                        <h1>{quiz.title}</h1>
                    </div>
                    <div className="quiz-timer">
                        <i className="bi bi-stopwatch"></i>
                        <span>
                            {formatTime(elapsedSeconds)}
                        </span>
                    </div>
                </div>
                <div className="quiz-progress-section">
                    <div className="quiz-progress-info">
                        <span>
                            Question {currentQuestionIndex + 1} of{" "}
                            {quiz.questions.length} {" | "}
                        </span>
                        <span>
                            {answeredCount}/{quiz.questions.length} Answered
                        </span>
                    </div>
                    <div className="quiz-progress-bar">
                        <div
                            className="quiz-progress-value"
                            style={{
                                width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%`
                            }}
                        ></div>
                    </div>
                </div>
                <div className="quiz-question-card">
                    <div className="quiz-question-top">
                        <span>
                            Question {currentQuestionIndex + 1}
                        </span>
                        <span className="quiz-question-type">
                            {currentQuestion.questionType === "SINGLE_CHOICE"
                                ? "Single Choice"
                                : "Multiple Choice"}
                        </span>
                    </div>
                    <h2>
                        {currentQuestion.content}
                    </h2>
                    <div className="quiz-answer-list">
                        {currentQuestion.answers.map(
                            (answer, index) => {
                                const isSelected =
                                    selectedAnswers[
                                        currentQuestion.id
                                    ]?.includes(answer.id);
                                return (
                                    <button
                                        type="button"
                                        key={answer.id}
                                        className={`quiz-answer-option ${isSelected
                                                ? "selected"
                                                : ""
                                            }`}
                                        onClick={() =>
                                            handleAnswerChange(
                                                currentQuestion.id,
                                                answer.id,
                                                currentQuestion.questionType
                                            )
                                        }
                                    >
                                        <span className="quiz-answer-letter">
                                            {String.fromCharCode(
                                                65 + index 
                                            )}
                                        </span>
                                        <span className="quiz-answer-content">
                                            {answer.content}
                                        </span>
                                        {isSelected && (
                                            <i className="bi bi-check-circle-fill"></i>
                                        )}
                                    </button>
                                );
                            }
                        )}
                    </div>
                </div>
                <div className="quiz-question-navigation">
                    <button
                        className="btn-quiz-navigation"
                        disabled={currentQuestionIndex === 0}
                        onClick={() =>
                            setCurrentQuestionIndex(
                                (previous) => previous - 1
                            )
                        }
                    >
                        <i className="bi bi-arrow-left"></i>
                        Previous
                    </button>
                    <div className="quiz-question-dots">
                        {quiz.questions.map(
                            (question, index) => (
                                <button
                                    type="button"
                                    key={question.id}
                                    className={`quiz-question-dot ${index === currentQuestionIndex
                                            ? "active"
                                            : ""
                                        } ${selectedAnswers[
                                            question.id
                                        ]?.length > 0
                                            ? "answered"
                                            : ""
                                        }`}
                                    onClick={() =>
                                        setCurrentQuestionIndex(
                                            index
                                        )
                                    }
                                >
                                    {index + 1}
                                </button>
                            )
                        )}
                    </div>
                    <button
                        className="btn-quiz-navigation"
                        disabled={
                            currentQuestionIndex ===
                            quiz.questions.length - 1
                        }
                        onClick={() =>
                            setCurrentQuestionIndex(
                                (previous) => previous + 1
                            )
                        }
                    >
                        Next
                        <i className="bi bi-arrow-right"></i>
                    </button>
                </div>
                {error && (
                    <div className="quiz-inline-error">
                        <i className="bi bi-exclamation-circle"></i>
                        {error}
                    </div>
                )}
                <div className="quiz-submit-footer">
                    <button
                        className="btn-submit-quiz"
                        disabled={submitting}
                        onClick={handleSubmitQuiz}
                    >
                        {submitting ? (
                            <>
                                <span
                                    className="spinner-border spinner-border-sm"
                                    role="status"
                                ></span>
                                Submitting...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-send-fill"></i>
                                Submit Quiz
                            </>
                        )}
                    </button>
                    <span>
                        You can submit even if you have not answered all questions.
                    </span>
                </div>
            </div>
        </div>
    );
}

export default QuizLearningPage;