import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import axios from "axios";
import { getStudentLesson, startLesson, completeLesson, type StudentLesson, type UserLessonProgress } from "../../api/lessonLearning.api";
import "../../styles/studentLearning.css";

interface LearningOutletContext {
    refreshLearning: () => Promise<void>;
}

function LessonLearningPage() {
    const { lessonId } = useParams<{ lessonId: string }>();
    const { refreshLearning } = useOutletContext<LearningOutletContext>();
    const [lesson, setLesson] = useState<StudentLesson | null>(null);
    const [progress, setProgress] = useState<UserLessonProgress | null>(null);
    const [loading, setLoading] = useState(true);
    const [completing, setCompleting] = useState(false);
    const [error, setError] = useState("");
    useEffect(() => {
        if (lessonId) {
            fetchLesson();
        }
    }, [lessonId]);
    const fetchLesson = async () => {
        if (!lessonId) {
            return;
        }
        try {
            setLoading(true);
            setError("");
            const lessonData = await getStudentLesson(lessonId);
            setLesson(lessonData);
            const progressData = await startLesson(lessonId);
            setProgress(progressData);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load lesson"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const handleCompleteLesson = async () => {
        if (!lessonId) {
            return;
        }
        if (progress?.status === "COMPLETED") {
            return;
        }
        try {
            setCompleting(true);
            setError("");
            const progressData =
                await completeLesson(lessonId);
            setProgress(progressData);
            await refreshLearning();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to complete lesson"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setCompleting(false);
        }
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
                <p>Loading lesson...</p>
            </div>
        );
    }
    if (error && !lesson) {
        return (
            <div className="learning-page-state learning-page-error">
                <i className="bi bi-exclamation-triangle"></i>
                <h3>Unable to Load Lesson</h3>
                <p>{error}</p>
                <button
                    className="btn btn-primary"
                    onClick={fetchLesson}
                >
                    Try Again
                </button>
            </div>
        );
    }
    if (!lesson) {
        return null;
    }
    const isCompleted = progress?.status === "COMPLETED";
    return (
        <div className="lesson-learning-page">
            <div className="lesson-learning-container">
                <div className="lesson-learning-header">
                    <div className="lesson-learning-type">
                        <i className="bi bi-book-half"></i>
                        <span>LESSON</span>
                    </div>
                    <h1>{lesson.title}</h1>
                    {lesson.description && (
                        <p>{lesson.description}</p>
                    )}
                </div>
                <div className="lesson-learning-content">
                    {lesson.content ? (
                        <div
                            className="lesson-content-body"
                            dangerouslySetInnerHTML={{
                                __html: lesson.content
                            }}
                        />
                    ) : (
                        <div className="lesson-empty-content">
                            <i className="bi bi-journal-x"></i>
                            <p>
                                This lesson does not have any content yet.
                            </p>
                        </div>
                    )}
                </div>
                {error && (
                    <div className="lesson-inline-error">
                        <i className="bi bi-exclamation-circle"></i>
                        <span>{error}</span>
                    </div>
                )}
                <div className="lesson-learning-footer">
                    <div className="lesson-progress-status">
                        {isCompleted ? (
                            <>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>Lesson Completed</span>
                            </>
                        ) : (
                            <>
                                <i className="bi bi-book"></i>
                                <span>Lesson In Progress</span>
                            </>
                        )}
                    </div>
                    <button
                        className={`btn-complete-lesson ${isCompleted
                            ? "completed"
                            : ""
                            }`}
                        disabled={isCompleted || completing}
                        onClick={handleCompleteLesson}
                    >
                        {completing ? (
                            <>
                                <span
                                    className="spinner-border spinner-border-sm"
                                    role="status"
                                ></span>
                                Completing...
                            </>
                        ) : isCompleted ? (
                            <>
                                <i className="bi bi-check-circle-fill"></i>
                                Completed
                            </>
                        ) : (
                            <>
                                <i className="bi bi-check-lg"></i>
                                Mark as Complete
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LessonLearningPage;