import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import axios from "axios";
import { getStudentLesson, getMyLessonProgress, startLesson, completeLesson, type StudentLesson, type UserLessonProgress } from "../../api/lessonLearning.api";
import "../../styles/studentLearning.css";
import { getMyUserLessonProgress } from "../../api/userLessonProgress.api";

interface LearningOutletContext {
    refreshLearning: () => Promise<void>;
}

function LessonLearningPage() {
    const navigate = useNavigate();
    const { courseId, lessonId } = useParams<{
        courseId: string;
        lessonId: string;
    }>();
    const { refreshLearning } =
        useOutletContext<LearningOutletContext>();
    const [lesson, setLesson] =
        useState<StudentLesson | null>(null);
    const [progress, setProgress] =
        useState<UserLessonProgress | null>(null);
    const [loading, setLoading] =
        useState(true);
    const [completing, setCompleting] =
        useState(false);
    const [error, setError] =
        useState("");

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
            const progresses = await getMyLessonProgress();
            const currentProgress = progresses.find((item) => item.lessonId === lessonId);
            if (currentProgress) {
                setProgress(currentProgress);
            }
            else {
                const newProgress = await startLesson(lessonId);
                setProgress(newProgress);
            }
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
        try {
            const progressData = await startLesson(lessonId);
            setProgress(progressData);
        } catch (error) {
            console.error("Failed to start lesson:", error);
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
            const progressData = await completeLesson(lessonId);
            setProgress(progressData);
            await refreshLearning();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message || "Failed to complete lesson");
            } else {
                setError("Something went wrong");
            }
        } finally {
            setCompleting(false);
        }
    };
    const handleStartVocabulary = () => {
        if (!courseId || !lessonId) {
            return;
        }
        navigate(
            `/student/courses/${courseId}/learn/lesson/${lessonId}/vocabulary`
        );
    };
    const handleStartGrammar = () => {
        if (!courseId || !lessonId) {
            return;
        }
        navigate(
            `/student/courses/${courseId}/learn/lesson/${lessonId}/grammar`
        );
    };
    const handleStartQuiz = (quizId: string) => {
        if (!courseId) {
            return;
        }
        navigate(
            `/student/courses/${courseId}/learn/quiz/${quizId}`
        );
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
    const isCompleted =
        progress?.status === "COMPLETED";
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
                    <div className="lesson-section-header">
                        <div className="lesson-section-icon">
                            <i className="bi bi-journal-text"></i>
                        </div>
                        <div>
                            <span>LEARNING CONTENT</span>
                            <h2>Lesson Content</h2>
                        </div>
                    </div>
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
                {lesson.vocabularies.length > 0 && (
                    <div className="lesson-learning-section vocabulary-section">
                        <div className="lesson-section-header">
                            <div className="lesson-section-icon vocabulary">
                                <i className="bi bi-translate"></i>
                            </div>
                            <div>
                                <span>VOCABULARY</span>
                                <h2>Words to Remember</h2>
                            </div>
                            <div className="lesson-section-count">
                                {lesson.vocabularies.length} words
                            </div>
                        </div>
                        <div className="lesson-vocabulary-preview">
                            <div className="lesson-vocabulary-preview-content">
                                <div className="lesson-vocabulary-preview-text">
                                    <h3>
                                        Build your vocabulary
                                    </h3>
                                    <p>
                                        Learn the important words from this
                                        lesson and track your learning progress.
                                    </p>
                                </div>
                                <div className="lesson-vocabulary-preview-words">
                                    {lesson.vocabularies
                                        .slice(0, 5)
                                        .map((vocabulary) => (
                                            <span
                                                key={vocabulary.id}
                                                className="lesson-vocabulary-word"
                                            >
                                                {vocabulary.word}
                                            </span>
                                        ))}
                                    {lesson.vocabularies.length > 5 && (
                                        <span className="lesson-vocabulary-more">
                                            +{lesson.vocabularies.length - 5}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button
                                className="btn-start-vocabulary"
                                onClick={handleStartVocabulary}
                            >
                                <i className="bi bi-play-fill"></i>
                                Learn Vocabulary
                                <i className="bi bi-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                )}
                {lesson.grammars.length > 0 && (
                    <div className="lesson-learning-section grammar-section">
                        <div className="lesson-section-header">
                            <div className="lesson-section-icon grammar">
                                <i className="bi bi-book"></i>
                            </div>
                            <div>
                                <span>GRAMMAR</span>
                                <h2>Grammar Topics</h2>
                            </div>
                            <div className="lesson-section-count">
                                {lesson.grammars.length} topics
                            </div>
                        </div>
                        <div className="lesson-grammar-preview">
                            <div className="lesson-grammar-preview-content">
                                <div className="lesson-grammar-preview-text">
                                    <h3>Improve your grammar</h3>
                                    <p>
                                        Learn the grammar points included in this lesson
                                        and understand how to use them in real situations.
                                    </p>
                                </div>
                                <div className="lesson-grammar-preview-topics">
                                    {lesson.grammars.slice(0, 4).map((grammar) => (
                                        <span
                                            key={grammar.id}
                                            className="lesson-grammar-topic"
                                        >
                                            <i className="bi bi-check2"></i>
                                            {grammar.title}
                                        </span>
                                    ))}
                                    {lesson.grammars.length > 4 && (
                                        <span className="lesson-grammar-more">
                                            +{lesson.grammars.length - 4} more
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button
                                className="btn-start-grammar"
                                onClick={handleStartGrammar}
                            >
                                <i className="bi bi-play-fill"></i>
                                Learn Grammar
                                <i className="bi bi-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                )}
                {lesson.quizzes.length > 0 && (
                    <div className="lesson-learning-section quiz-section">
                        <div className="lesson-section-header">
                            <div className="lesson-section-icon quiz">
                                <i className="bi bi-patch-question"></i>
                            </div>
                            <div>
                                <span>QUIZ</span>
                                <h2>Test Your Knowledge</h2>
                            </div>
                        </div>
                        <div className="lesson-quiz-list">
                            {lesson.quizzes.map(
                                (quiz) => (
                                    <div
                                        className="lesson-quiz-card"
                                        key={quiz.id}
                                    >
                                        <div className="lesson-quiz-info">
                                            <div className="lesson-quiz-icon">
                                                <i className="bi bi-patch-question-fill"></i>
                                            </div>
                                            <div>
                                                <h3>
                                                    {quiz.title}
                                                </h3>
                                                {quiz.description && (
                                                    <p>
                                                        {quiz.description}
                                                    </p>
                                                )}
                                                <span className="lesson-quiz-score">
                                                    <i className="bi bi-trophy"></i>
                                                    Passing score: {quiz.passingScore}%
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            className="btn-start-lesson-quiz"
                                            onClick={() =>
                                                handleStartQuiz(
                                                    quiz.id
                                                )
                                            }
                                        >
                                            Start Quiz
                                            <i className="bi bi-arrow-right"></i>
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                )}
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
                                <span>
                                    Lesson Completed
                                </span>
                            </>
                        ) : (
                            <>
                                <i className="bi bi-book"></i>
                                <span>
                                    Lesson In Progress
                                </span>
                            </>
                        )}
                    </div>
                    <button
                        className={`btn-complete-lesson ${isCompleted ? "completed" : ""}`}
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