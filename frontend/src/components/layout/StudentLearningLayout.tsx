import { useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { getCourseLearning, type LearningItemStatus, type StudentLearningCourse, type LearningModule } from "../../api/studentLearning.api";


interface LearningNavigationItem {
    id: string;
    type: "LESSON" | "QUIZ";
    title: string;
    moduleId: string;
    moduleTitle: string;
    status: LearningItemStatus;
    lessonId?: string;
}
function StudentLearningLayout() {
    const navigate = useNavigate();
    const { courseId, lessonId, quizId } = useParams();
    const [course, setCourse] =
        useState<StudentLearningCourse | null>(null);
    const [loading, setLoading] =
        useState(true);
    const [error, setError] =
        useState("");
    const [expandedModules, setExpandedModules] =
        useState<string[]>([]);
    useEffect(() => {
        if (courseId) {
            fetchLearningData();
        }
    }, [courseId]);
    useEffect(() => {
        if (!course) {
            return;
        }
        const activeModule = course.modules.find(
            (module: LearningModule) =>
                module.lessons.some(
                    (lesson) =>
                        lesson.id === lessonId
                ) ||
                module.quizzes.some(
                    (quiz) =>
                        quiz.id === quizId
                )
        );
        if (
            activeModule &&
            !expandedModules.includes(activeModule.id)
        ) {
            setExpandedModules((prev) => [
                ...prev,
                activeModule.id
            ]);
        }
    }, [
        course,
        lessonId,
        quizId
    ]);
    const fetchLearningData = async () => {
        if (!courseId) {
            return;
        }
        try {
            setLoading(true);
            setError("");
            const data =
                await getCourseLearning(courseId);
            setCourse(data);
            if (data.modules.length > 0) {
                setExpandedModules([
                    data.modules[0].id
                ]);
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load learning data"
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
    const navigationItems =
        useMemo((): LearningNavigationItem[] => {
            if (!course) {
                return [];
            }
            return course.modules.flatMap(
                (module: LearningModule) => {
                    const items: LearningNavigationItem[] = [];
                    module.lessons.forEach(
                        (lesson) => {
                            items.push({
                                id: lesson.id,
                                type: "LESSON",
                                title: lesson.title,
                                moduleId: module.id,
                                moduleTitle: module.title,
                                status: lesson.status
                            });
                            module.quizzes
                                .filter(
                                    (quiz) =>
                                        quiz.lessonId === lesson.id
                                )
                                .forEach(
                                    (quiz) => {
                                        items.push({
                                            id: quiz.id,
                                            type: "QUIZ",
                                            title: quiz.title,
                                            moduleId: module.id,
                                            moduleTitle:
                                                module.title,
                                            status:
                                                quiz.status,
                                            lessonId:
                                                quiz.lessonId
                                        });
                                    }
                                );
                        }
                    );
                    return items;
                }
            );
        }, [course]);
    const currentIndex =
        navigationItems.findIndex(
            (item) =>
                item.id === lessonId ||
                item.id === quizId
        );
    const currentItem =
        currentIndex >= 0
            ? navigationItems[currentIndex]
            : null;
    const previousItem =
        currentIndex > 0
            ? navigationItems[currentIndex - 1]
            : null;
    const nextItem =
        currentIndex >= 0 &&
            currentIndex < navigationItems.length - 1
            ? navigationItems[currentIndex + 1]
            : null;
    const toggleModule = (
        moduleId: string
    ) => {
        setExpandedModules((prev) => {
            if (prev.includes(moduleId)) {
                return prev.filter(
                    (id) => id !== moduleId
                );
            }
            return [
                ...prev,
                moduleId
            ];
        });
    };
    const navigateToItem = (
        item: LearningNavigationItem
    ) => {
        if (!courseId) {
            return;
        }
        if (item.type === "LESSON") {
            navigate(
                `/student/courses/${courseId}/learn/lesson/${item.id}`
            );
            return;
        }
        navigate(
            `/student/courses/${courseId}/learn/quiz/${item.id}`
        );
    };
    const getStatusIcon = (
        status: LearningItemStatus
    ) => {
        if (status === "COMPLETED") {
            return (
                <i className="bi bi-check-circle-fill learning-status-completed"></i>
            );
        }
        if (status === "LEARNING") {
            return (
                <i className="bi bi-play-circle-fill learning-status-learning"></i>
            );
        }
        return (
            <i className="bi bi-circle learning-status-not-started"></i>
        );
    };
    if (loading) {
        return (
            <div className="learning-loading">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
                <p>
                    Loading your learning space...
                </p>
            </div>
        );
    }
    if (error || !course) {
        return (
            <div className="learning-error">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <h3>
                    Unable to load learning space
                </h3>
                <p>
                    {error ||
                        "Course data could not be loaded."}
                </p>
                <button
                    className="btn btn-primary"
                    onClick={fetchLearningData}
                >
                    Try Again
                </button>
            </div>
        );
    }
    return (
        <div className="learning-space">
            <aside className="learning-sidebar">
                <div className="learning-sidebar-header">
                    <button
                        className="learning-back-btn"
                        onClick={() =>
                            navigate("/student/courses")
                        }
                    >
                        <i className="bi bi-arrow-left"></i>
                        <span>
                            My Courses
                        </span>
                    </button>
                    <div className="learning-course-info">
                        <span className="learning-course-level">
                            {course.level.code}
                        </span>
                        <h2>
                            {course.title}
                        </h2>
                        <p>
                            {course.code}
                        </p>
                    </div>
                </div>
                <div className="learning-roadmap">
                    {course.modules.length === 0 ? (
                        <div className="learning-sidebar-empty">
                            <i className="bi bi-journal-x"></i>
                            <p>
                                No learning content available.
                            </p>
                        </div>
                    ) : (
                        course.modules.map(
                            (module: LearningModule, index) => {
                                const isExpanded =
                                    expandedModules.includes(
                                        module.id
                                    );
                                return (
                                    <div
                                        className="learning-module"
                                        key={module.id}
                                    >
                                        <button
                                            className={`learning-module-header ${isExpanded
                                                ? "expanded"
                                                : ""
                                                }`}
                                            onClick={() =>
                                                toggleModule(
                                                    module.id
                                                )
                                            }
                                        >
                                            <div className="learning-module-number">
                                                {index + 1}
                                            </div>
                                            <div className="learning-module-info">
                                                <span>
                                                    Module {index + 1}
                                                </span>
                                                <strong>
                                                    {module.title}
                                                </strong>
                                            </div>
                                            <i
                                                className={`bi bi-chevron-down learning-module-chevron ${isExpanded
                                                    ? "rotate"
                                                    : ""
                                                    }`}
                                            ></i>
                                        </button>
                                        {isExpanded && (
                                            <div className="learning-module-content">
                                                {module.lessons.map(
                                                    (lesson) => {
                                                        const isActive =
                                                            lesson.id ===
                                                            lessonId;
                                                        return (
                                                            <div
                                                                key={
                                                                    lesson.id
                                                                }
                                                            >
                                                                <button
                                                                    className={`learning-item ${isActive
                                                                        ? "active"
                                                                        : ""
                                                                        }`}
                                                                    onClick={() =>
                                                                        navigateToItem({
                                                                            id: lesson.id,
                                                                            type: "LESSON",
                                                                            title: lesson.title,
                                                                            moduleId: module.id,
                                                                            moduleTitle: module.title,
                                                                            status: lesson.status
                                                                        })
                                                                    }
                                                                >
                                                                    <span className="learning-item-status">
                                                                        {getStatusIcon(
                                                                            lesson.status
                                                                        )}
                                                                    </span>
                                                                    <span className="learning-item-title">
                                                                        {lesson.title}
                                                                    </span>
                                                                    <i className="bi bi-play-fill learning-item-type"></i>
                                                                </button>
                                                                {module.quizzes
                                                                    .filter(
                                                                        (quiz) =>
                                                                            quiz.lessonId ===
                                                                            lesson.id
                                                                    )
                                                                    .map(
                                                                        (quiz) => {
                                                                            const isQuizActive =
                                                                                quiz.id ===
                                                                                quizId;
                                                                            return (
                                                                                <button
                                                                                    key={
                                                                                        quiz.id
                                                                                    }
                                                                                    className={`learning-item learning-quiz-item ${isQuizActive
                                                                                        ? "active"
                                                                                        : ""
                                                                                        }`}
                                                                                    onClick={() =>
                                                                                        navigateToItem({
                                                                                            id: quiz.id,
                                                                                            type: "QUIZ",
                                                                                            title: quiz.title,
                                                                                            moduleId: module.id,
                                                                                            moduleTitle: module.title,
                                                                                            status: quiz.status,
                                                                                            lessonId: quiz.lessonId
                                                                                        })
                                                                                    }
                                                                                >
                                                                                    <span className="learning-item-status">
                                                                                        {getStatusIcon(
                                                                                            quiz.status
                                                                                        )}
                                                                                    </span>
                                                                                    <span className="learning-item-title">
                                                                                        {quiz.title}
                                                                                    </span>
                                                                                    <i className="bi bi-patch-question learning-item-type"></i>
                                                                                </button>
                                                                            );
                                                                        }
                                                                    )}
                                                            </div>
                                                        );
                                                    }
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            }
                        )
                    )}
                </div>
            </aside>
            <section className="learning-main">
                <div className="learning-main-content">
                    <Outlet
                        context={{
                            course,
                            currentItem,
                            refreshLearning:
                                fetchLearningData
                        }}
                    />
                </div>
                {currentItem && (
                    <div className="learning-navigation">
                        <button
                            className="learning-nav-btn previous"
                            disabled={!previousItem}
                            onClick={() =>
                                previousItem &&
                                navigateToItem(
                                    previousItem
                                )
                            }
                        >
                            <i className="bi bi-arrow-left"></i>
                            <div>
                                <span>
                                    Previous
                                </span>
                                {previousItem && (
                                    <strong>
                                        {previousItem.title}
                                    </strong>
                                )}
                            </div>
                        </button>
                        <button
                            className="learning-nav-btn next"
                            disabled={!nextItem}
                            onClick={() =>
                                nextItem &&
                                navigateToItem(
                                    nextItem
                                )
                            }
                        >
                            <div>
                                <span>
                                    Next
                                </span>
                                {nextItem && (
                                    <strong>
                                        {nextItem.title}
                                    </strong>
                                )}
                            </div>
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}
export default StudentLearningLayout;