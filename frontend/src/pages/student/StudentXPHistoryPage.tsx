import { useEffect, useState } from "react";
import axios from "axios";
import { getMyXPHistory, type XPHistory } from "../../api/xpHistory.api";


function StudentXPHistoryPage() {
    const [histories, setHistories] = useState<XPHistory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchXPHistory();
    }, []);

    const fetchXPHistory = async () => {
        try {
            setLoading(true);
            setError("");
            const response =
                await getMyXPHistory();
            setHistories(response.data || []);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load XP history"
                );
            } else {
                setError(
                    "Something went wrong"
                );
            }
        } finally {
            setLoading(false);
        }
    };
    const totalXP = histories.reduce(
        (total, item) =>
            total + item.earnedXP,
        0
    );
    const lessonXP = histories
        .filter(item => item.lessonId)
        .reduce(
            (total, item) =>
                total + item.earnedXP,
            0
        );
    const quizXP = histories
        .filter(item => item.quizId)
        .reduce(
            (total, item) =>
                total + item.earnedXP,
            0
        );
    const formatDate = (
        dateString: string
    ) => {
        const date =
            new Date(dateString);
        return new Intl.DateTimeFormat(
            "en-US",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        ).format(date);
    };
    if (loading) {
        return (
            <div className="xp-history-loading">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
                <p>
                    Loading XP history...
                </p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="xp-history-error">
                <i className="bi bi-exclamation-triangle"></i>
                <h3>
                    Unable to Load XP History
                </h3>
                <p>
                    {error}
                </p>
                <button
                    className="btn btn-primary"
                    onClick={fetchXPHistory}
                >
                    Try Again
                </button>
            </div>
        );
    }
    return (
        <div className="student-xp-history">
            <div className="xp-history-header">
                <div>
                    <h1>
                        XP History
                    </h1>
                    <p>
                        Track your learning achievements
                        and earned experience points.
                    </p>
                </div>
            </div>
            <div className="xp-summary-grid">
                <div className="xp-summary-card xp-total-card">
                    <div className="xp-summary-icon">
                        <i className="bi bi-stars"></i>
                    </div>
                    <div className="xp-summary-content">
                        <span>
                            Total XP Earned
                        </span>
                        <strong>
                            {totalXP} XP
                        </strong>
                    </div>
                </div>
                <div className="xp-summary-card">
                    <div className="xp-summary-icon">
                        <i className="bi bi-book-half"></i>
                    </div>
                    <div className="xp-summary-content">
                        <span>
                            XP from Lessons
                        </span>
                        <strong>
                            {lessonXP} XP
                        </strong>
                    </div>
                </div>
                <div className="xp-summary-card">
                    <div className="xp-summary-icon">
                        <i className="bi bi-patch-question"></i>
                    </div>
                    <div className="xp-summary-content">
                        <span>
                            XP from Quizzes
                        </span>
                        <strong>
                            {quizXP} XP
                        </strong>
                    </div>
                </div>
            </div>
            <div className="xp-history-card">
                <div className="xp-history-card-header">
                    <div>
                        <h2>
                            Recent Activities
                        </h2>
                        <p>
                            Your latest XP rewards
                        </p>
                    </div>
                    <div className="xp-history-count">
                        <i className="bi bi-clock-history"></i>
                        {histories.length} Activities
                    </div>
                </div>
                {histories.length === 0 ? (
                    <div className="xp-history-empty">
                        <div className="xp-empty-icon">
                            <i className="bi bi-stars"></i>
                        </div>
                        <h3>
                            No XP yet
                        </h3>
                        <p>
                            Complete lessons and pass quizzes
                            to start earning XP.
                        </p>
                    </div>
                ) : (
                    <div className="xp-history-list">
                        {histories.map((item) => {
                            const isLesson =
                                item.lessonId !== null;
                            const title =
                                item.lesson?.title ||
                                item.quiz?.title ||
                                "Learning Activity";
                            return (
                                <div
                                    className="xp-history-item"
                                    key={item.id}
                                >
                                    <div
                                        className={`
                                            xp-history-icon
                                            ${isLesson
                                                ? "lesson"
                                                : "quiz"
                                            }
                                        `}
                                    >
                                        <i
                                            className={
                                                isLesson
                                                    ? "bi bi-book-half"
                                                    : "bi bi-patch-question"
                                            }
                                        ></i>
                                    </div>
                                    <div className="xp-history-info">
                                        <h3>
                                            {title}
                                        </h3>
                                        <p>
                                            {item.reason}
                                        </p>
                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {formatDate(
                                                item.createdAt
                                            )}
                                        </span>
                                    </div>
                                    <div className="xp-earned">
                                        +{item.earnedXP} XP
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentXPHistoryPage;