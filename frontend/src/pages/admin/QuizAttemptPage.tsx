import { useEffect, useState } from "react";
import { getAllQuizAttempts, getQuizAttemptDetail, type QuizAttempt, type QuizAttemptDetail } from "../../api/quizAttempt.api";

function QuizAttemptPage() {
    const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedAttemptDetail, setSelectedAttemptDetail] =
        useState<QuizAttemptDetail | null>(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const [detailError, setDetailError] = useState("");

    useEffect(() => {
        const fetchQuizAttempts = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await getAllQuizAttempts();
                setAttempts(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load quiz attempts"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchQuizAttempts();
    }, []);

    const formatDateTime = (
        date: string | null
    ) => {
        if (!date) {
            return "-";
        }
        return new Date(date).toLocaleString();
    };

    const getScoreBadge = (
        score: number,
        passingScore: number
    ) => {
        return score >= passingScore
            ? "badge text-bg-success"
            : "badge text-bg-danger";
    };
    const handleViewDetail = async (
        attemptId: string
    ) => {
        try {
            setDetailLoading(true);
            setDetailError("");
            setSelectedAttemptDetail(null);
            setShowDetailModal(true);

            const response = await getQuizAttemptDetail(
                attemptId
            );

            setSelectedAttemptDetail(
                response.data
            );
        } catch (error: any) {
            setDetailError(
                error.response?.data?.message ||
                "Failed to load quiz attempt detail"
            );
        } finally {
            setDetailLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }

    return (
        <div>
            <div className="mb-4">
                <h1 className="h2 mb-1">
                    Quiz Attempts
                </h1>
                <p className="text-muted mb-0">
                    Manage users quiz attempt history
                </p>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>User</th>
                                    <th>Email</th>
                                    <th>Quiz</th>
                                    <th>Score</th>
                                    <th>Attempt</th>
                                    <th>Started At</th>
                                    <th>Submitted At</th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {attempts.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={9}
                                            className="text-center text-muted"
                                        >
                                            No quiz attempts found
                                        </td>
                                    </tr>
                                ) : (
                                    attempts.map(
                                        (attempt, index) => (
                                            <tr
                                                key={attempt.id}
                                            >
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td className="fw-semibold">
                                                    {
                                                        attempt.user
                                                            .fullName
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        attempt.user
                                                            .email
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        attempt.quiz
                                                            .title
                                                    }
                                                </td>
                                                <td>
                                                    <span
                                                        className={getScoreBadge(
                                                            attempt.score,
                                                            attempt.quiz.passingScore
                                                        )}
                                                    >
                                                        {attempt.score}
                                                    </span>
                                                </td>
                                                <td>
                                                    {
                                                        attempt.attemptNumber
                                                    }
                                                </td>
                                                <td>
                                                    {formatDateTime(
                                                        attempt.startedAt
                                                    )}
                                                </td>
                                                <td>
                                                    {formatDateTime(
                                                        attempt.submittedAt
                                                    )}
                                                </td>
                                                <td className="text-end">
                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() => handleViewDetail(attempt.id)}
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {showDetailModal && (
                <div
                    className="modal fade show"
                    style={{
                        display: "block",
                        backgroundColor: "rgba(0,0,0,0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-scrollable">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Quiz Attempt Detail
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setSelectedAttemptDetail(null);
                                        setDetailError("");
                                    }}
                                ></button>
                            </div>
                            <div className="modal-body">
                                {detailLoading && (
                                    <div className="text-center py-4">
                                        <div
                                            className="spinner-border"
                                            role="status"
                                        >
                                            <span className="visually-hidden">
                                                Loading...
                                            </span>
                                        </div>
                                    </div>
                                )}
                                {detailError && (
                                    <div className="alert alert-danger">
                                        {detailError}
                                    </div>
                                )}
                                {selectedAttemptDetail && (
                                    <>
                                        <div className="row mb-4">
                                            <div className="col-md-4">
                                                <strong>Score:</strong>
                                                <div>
                                                    {selectedAttemptDetail.score}
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <strong>Attempt:</strong>
                                                <div>
                                                    {selectedAttemptDetail.attemptNumber}
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <strong>Submitted At:</strong>
                                                <div>
                                                    {formatDateTime(
                                                        selectedAttemptDetail.submittedAt
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {selectedAttemptDetail.questions.map(
                                            (question, index) => (
                                                <div
                                                    key={question.questionId}
                                                    className="card mb-3"
                                                >
                                                    <div className="card-body">
                                                        <div className="d-flex justify-content-between mb-3">
                                                            <h6 className="mb-0">
                                                                Question {index + 1}
                                                            </h6>
                                                            <span
                                                                className={
                                                                    question.isCorrect
                                                                        ? "badge text-bg-success"
                                                                        : "badge text-bg-danger"
                                                                }
                                                            >
                                                                {question.isCorrect
                                                                    ? "Correct"
                                                                    : "Incorrect"}
                                                            </span>
                                                        </div>
                                                        <p className="fw-semibold">
                                                            {question.question}
                                                        </p>
                                                        <div className="mb-2">
                                                            <strong>
                                                                Selected Answer:
                                                            </strong>
                                                            {question.selectedAnswers.length === 0 ? (
                                                                <div className="text-muted">
                                                                    No answer
                                                                </div>
                                                            ) : (
                                                                <ul className="mb-0">
                                                                    {question.selectedAnswers.map(
                                                                        answer => (
                                                                            <li
                                                                                key={answer.id}
                                                                            >
                                                                                {
                                                                                    answer.content
                                                                                }
                                                                            </li>
                                                                        )
                                                                    )}
                                                                </ul>
                                                            )}
                                                        </div>
                                                        {!question.isCorrect && (
                                                            <div>
                                                                <strong>
                                                                    Correct Answer:
                                                                </strong>
                                                                <ul className="mb-0">
                                                                    {question.correctAnswers.map(
                                                                        answer => (
                                                                            <li
                                                                                key={answer.id}
                                                                            >
                                                                                {
                                                                                    answer.content
                                                                                }
                                                                            </li>
                                                                        )
                                                                    )}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                        )}
                                    </>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setSelectedAttemptDetail(null);
                                        setDetailError("");
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default QuizAttemptPage;