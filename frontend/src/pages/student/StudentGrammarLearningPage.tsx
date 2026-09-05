import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
    getStudentLesson,
    type StudentLesson
} from "../../api/lessonLearning.api";

function GrammarLearningPage() {
    const navigate = useNavigate();
    const { courseId, lessonId } = useParams<{
        courseId: string;
        lessonId: string;
    }>();
    const [lesson, setLesson] = useState<StudentLesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeGrammarId, setActiveGrammarId] = useState<string | null>(null);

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

            if (lessonData.grammars.length > 0) {
                setActiveGrammarId(lessonData.grammars[0].id);
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load grammar"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleBackToLesson = () => {
        if (!courseId || !lessonId) {
            return;
        }

        navigate(
            `/student/courses/${courseId}/learn/lesson/${lessonId}`
        );
    };

    if (loading) {
        return (
            <div className="grammar-page-state">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>

                <p>Loading grammar...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="grammar-page-state grammar-page-error">
                <i className="bi bi-exclamation-triangle"></i>

                <h3>Unable to Load Grammar</h3>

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

    if (!lesson || lesson.grammars.length === 0) {
        return (
            <div className="grammar-page-state">
                <i className="bi bi-book"></i>

                <h3>No Grammar Available</h3>

                <p>
                    This lesson does not have any grammar topics yet.
                </p>

                <button
                    className="btn btn-primary"
                    onClick={handleBackToLesson}
                >
                    Back to Lesson
                </button>
            </div>
        );
    }

    const activeGrammar = lesson.grammars.find(
        (grammar) => grammar.id === activeGrammarId
    );

    return (
        <div className="grammar-learning-page">
            <div className="grammar-learning-container">
                <button
                    className="grammar-back-button"
                    onClick={handleBackToLesson}
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Lesson
                </button>

                <div className="grammar-learning-header">
                    <div className="grammar-learning-label">
                        <i className="bi bi-book"></i>
                        GRAMMAR
                    </div>

                    <h1>{lesson.title}</h1>

                    <p>
                        Learn and understand the grammar points in this lesson.
                    </p>
                </div>

                <div className="grammar-learning-layout">
                    <div className="grammar-topic-sidebar">
                        <div className="grammar-topic-sidebar-header">
                            <span>GRAMMAR TOPICS</span>

                            <strong>
                                {lesson.grammars.length}
                            </strong>
                        </div>

                        <div className="grammar-topic-list">
                            {lesson.grammars.map(
                                (grammar, index) => (
                                    <button
                                        key={grammar.id}
                                        className={`grammar-topic-item ${
                                            activeGrammarId === grammar.id
                                                ? "active"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            setActiveGrammarId(grammar.id)
                                        }
                                    >
                                        <span className="grammar-topic-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="grammar-topic-title">
                                            {grammar.title}
                                        </span>

                                        <i className="bi bi-chevron-right"></i>
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {activeGrammar && (
                        <div className="grammar-content-card">
                            <div className="grammar-content-top">
                                <span className="grammar-content-number">
                                    Grammar Topic{" "}
                                    {lesson.grammars.findIndex(
                                        (grammar) =>
                                            grammar.id === activeGrammar.id
                                    ) + 1}
                                </span>

                                <span className="grammar-topic-badge">
                                    <i className="bi bi-bookmark-fill"></i>
                                    Grammar
                                </span>
                            </div>

                            <h2>{activeGrammar.title}</h2>

                            <div className="grammar-content-section">
                                <div className="grammar-content-section-title">
                                    <i className="bi bi-lightbulb"></i>
                                    Explanation
                                </div>

                                <p>
                                    {activeGrammar.explanation}
                                </p>
                            </div>

                            {activeGrammar.example && (
                                <div className="grammar-example-box">
                                    <div className="grammar-example-label">
                                        <i className="bi bi-chat-quote"></i>
                                        Example
                                    </div>

                                    <p>
                                        {activeGrammar.example}
                                    </p>
                                </div>
                            )}

                            <div className="grammar-content-footer">
                                <button
                                    className="btn-grammar-previous"
                                    disabled={
                                        lesson.grammars.findIndex(
                                            (grammar) =>
                                                grammar.id === activeGrammar.id
                                        ) === 0
                                    }
                                    onClick={() => {
                                        const currentIndex =
                                            lesson.grammars.findIndex(
                                                (grammar) =>
                                                    grammar.id ===
                                                    activeGrammar.id
                                            );

                                        if (currentIndex > 0) {
                                            setActiveGrammarId(
                                                lesson.grammars[
                                                    currentIndex - 1
                                                ].id
                                            );
                                        }
                                    }}
                                >
                                    <i className="bi bi-arrow-left"></i>
                                    Previous
                                </button>

                                <span className="grammar-progress-text">
                                    {lesson.grammars.findIndex(
                                        (grammar) =>
                                            grammar.id === activeGrammar.id
                                    ) + 1}{" "}
                                    / {lesson.grammars.length}
                                </span>

                                <button
                                    className="btn-grammar-next"
                                    disabled={
                                        lesson.grammars.findIndex(
                                            (grammar) =>
                                                grammar.id === activeGrammar.id
                                        ) ===
                                        lesson.grammars.length - 1
                                    }
                                    onClick={() => {
                                        const currentIndex =
                                            lesson.grammars.findIndex(
                                                (grammar) =>
                                                    grammar.id ===
                                                    activeGrammar.id
                                            );

                                        if (
                                            currentIndex <
                                            lesson.grammars.length - 1
                                        ) {
                                            setActiveGrammarId(
                                                lesson.grammars[
                                                    currentIndex + 1
                                                ].id
                                            );
                                        }
                                    }}
                                >
                                    Next
                                    <i className="bi bi-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default GrammarLearningPage;