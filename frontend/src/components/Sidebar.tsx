import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const [user, setUser] = useState(
        JSON.parse(
            localStorage.getItem("user") || "{}"
        )
    );
    useEffect(() => {

        const handleUserUpdated = () => {

            const updatedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            setUser(updatedUser);
        };

        window.addEventListener(
            "userUpdated",
            handleUserUpdated
        );

        return () => {

            window.removeEventListener(
                "userUpdated",
                handleUserUpdated
            );

        };

    }, []);

    const role = user.role;

    const profilePath =
        role === "ADMIN"
            ? "/admin/profile"
            : role === "LECTURER"
                ? "/lecturer/profile"
                : "/student/profile";

    return (

        <aside id="sidebar-wrapper">

            {/* Logo */}
            <div className="sidebar-brand">

                <div className="brand-icon">
                    <i className="bi bi-mortarboard-fill"></i>
                </div>

                <div>

                    <div className="brand-title">
                        English Learning
                    </div>

                    <div className="brand-subtitle">
                        SYSTEM
                    </div>

                </div>

            </div>


            <div className="sidebar-menu">

                {/* Dashboard */}

                <div className="sidebar-section">
                    <div className="sidebar-section-title">
                        MAIN MENU
                    </div>
                    <NavLink
                        to={
                            role === "ADMIN"
                                ? "/admin"
                                : role === "LECTURER"
                                    ? "/lecturer"
                                    : "/student"
                        }
                        end
                        className="sidebar-link"
                    >
                        <i className="bi bi-grid-1x2-fill"></i>
                        <span>
                            Dashboard
                        </span>

                    </NavLink>

                </div>


                {/* ADMIN */}

                {role === "ADMIN" && (
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">
                            ADMINISTRATION
                        </div>
                        <NavLink
                            to="/admin/users"
                            className="sidebar-link"
                        >
                            <i className="bi bi-people-fill"></i>
                            <span>
                                Users
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/enrollments"
                            className="sidebar-link"
                        >
                            <i className="bi bi-journal-check"></i>
                            <span>
                                Enrollments
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/roles"
                            className="sidebar-link"
                        >
                            <i className="bi bi-shield-lock-fill"></i>
                            <span>
                                Roles
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/ranks"
                            className="sidebar-link"
                        >
                            <i className="bi bi-trophy-fill"></i>
                            <span>
                                Ranks
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/user-lesson-progress"
                            className="sidebar-link"
                        >
                            <i className="bi bi-bar-chart-line"></i>
                            <span>
                                User Lesson Progress
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/user-vocabularies"
                            className="sidebar-link"
                        >
                            <i className="bi bi-translate"></i>
                            <span>
                                User Vocabulary
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/quiz-attempts"
                            className="sidebar-link"
                        >
                            <i className="bi bi-clipboard-check me-2"></i>
                            <span>
                                Quiz Attempts
                            </span>
                        </NavLink>
                        <NavLink
                            to="/admin/xp-histories"
                            className="sidebar-link"
                        >
                            <i className="bi bi-star-fill me-2"></i>
                            <span>
                                XP History
                            </span>
                        </NavLink>
                        <div className="sidebar-section-title">
                            CONTENT MANAGEMENT
                        </div>
                        <NavLink
                            to="/admin/cefr-levels"
                            className="sidebar-link"
                        >
                            <i className="bi bi-bar-chart-steps me-2"></i>
                            CEFR Levels
                        </NavLink>

                        <NavLink
                            to="/admin/courses"
                            className="sidebar-link"
                        >
                            <i className="bi bi-mortarboard me-2"></i>
                            Courses
                        </NavLink>
                        <NavLink
                            to="/admin/modules"
                            className="sidebar-link"
                        >
                            <i className="bi bi-collection me-2"></i>
                            Modules
                        </NavLink>
                        <NavLink
                            to="/admin/lessons"
                            className="sidebar-link"
                        >
                            <i className="bi bi-book me-2"></i>
                            Lessons
                        </NavLink>
                        <NavLink
                            to="/admin/grammars"
                            className="sidebar-link"
                        >
                            <i className="bi bi-book me-2"></i>
                            Grammar
                        </NavLink>
                        <NavLink
                            to="/admin/vocabularies"
                            className="sidebar-link"
                        >
                            <i className="bi bi-translate me-2"></i>
                            Vocabulary
                        </NavLink>
                        <NavLink
                            to="/admin/quizzes"
                            className="sidebar-link"
                        >
                            <i className="bi bi-ui-checks me-2"></i>
                            Quiz
                        </NavLink>
                        <NavLink
                            to="/admin/questions"
                            className="sidebar-link"
                        >
                            <i className="bi bi-question-circle me-2"></i>
                            Question
                        </NavLink>
                        <NavLink
                            to="/admin/answers"
                            className="sidebar-link"
                        >
                            <i className="bi bi-check-circle me-2"></i>
                            Answer
                        </NavLink>
                        <NavLink
                            to="/admin/media"
                            className="sidebar-link"
                        >
                            <i className="bi bi-images me-2"></i>
                            Media
                        </NavLink>
                    </div>

                )}


                {/* LECTURER */}

                {role === "LECTURER" && (

                    <div className="sidebar-section">

                        <div className="sidebar-section-title">
                            CONTENT MANAGEMENT
                        </div>

                        <NavLink
                            to="/lecturer/modules"
                            className="sidebar-link"
                        >

                            <i className="bi bi-collection-fill"></i>

                            <span>
                                Modules
                            </span>

                        </NavLink>
                        <NavLink
                            to="/lecturer/grammars"
                            className="sidebar-link"
                        >

                            <i className="bi bi-book me"></i>

                            <span>
                                Grammars
                            </span>

                        </NavLink>

                        <NavLink
                            to="/lecturer/lessons"
                            className="sidebar-link"
                        >

                            <i className="bi bi-journal-bookmark-fill"></i>

                            <span>
                                Lessons
                            </span>

                        </NavLink>

                        <NavLink
                            to="/lecturer/quizzes"
                            className="sidebar-link"
                        >
                            <i className="bi bi-patch-question-fill"></i>
                            <span>
                                Quizzes
                            </span>

                        </NavLink>
                        <NavLink
                            to="/lecturer/vocabularies"
                            className="sidebar-link"
                        >

                            <i className="bi bi-translate"></i>

                            <span>
                                Vocabulary
                            </span>

                        </NavLink>
                        <NavLink
                            to="/lecturer/questions"
                            className="sidebar-link"
                        >

                            <i className="bi bi-question-circle me"></i>

                            <span>
                                Questions
                            </span>

                        </NavLink>
                        <NavLink
                            to="/lecturer/answers"
                            className="sidebar-link"
                        >

                            <i className="bi bi-check-circle me"></i>

                            <span>
                                Answers
                            </span>

                        </NavLink>


                    </div>

                )}


                {/* STUDENT */}

                {role === "STUDENT" && (
                    <>
                        <div className="sidebar-section">
                            <div className="sidebar-section-title">
                                MY LEARNING
                            </div>
                            <NavLink
                                to="/student/courses"
                                className="sidebar-link"
                            >
                                <i className="bi bi-mortarboard-fill"></i>
                                <span>
                                    My Courses
                                </span>
                            </NavLink>
                            <NavLink
                                to="/student/courses/browse"
                                className="sidebar-link"
                            >
                                <i className="bi bi-compass-fill"></i>
                                <span>
                                    Browse Courses
                                </span>
                            </NavLink>
                        </div>
                        <div className="sidebar-section">
                            <div className="sidebar-section-title">
                                PROGRESS
                            </div>
                            <NavLink
                                to="/student/xp-histories"
                                className="sidebar-link"
                            >
                                <i className="bi bi-star-fill"></i>
                                <span>
                                    XP History
                                </span>
                            </NavLink>
                        </div>
                    </>
                )}
            </div>

            <div
                className="sidebar-footer"
                onClick={() => navigate(profilePath)}
                role="button"
                tabIndex={0}
            >
                <div className="sidebar-user-icon">
                    {user.avatar?.fileUrl ? (
                        <img
                            src={`http://localhost:3000${user.avatar.fileUrl}`}
                            alt={user.fullName || "User"}
                        />
                    ) : (
                        user.fullName?.charAt(0).toUpperCase() || "U"
                    )}
                </div>

                <div className="sidebar-user-info">

                    <div className="sidebar-user-name">
                        {user.fullName || "User"}
                    </div>

                    <div className="sidebar-user-role">
                        {role || "USER"}
                    </div>

                </div>

                <i className="bi bi-chevron-right sidebar-profile-arrow"></i>

            </div>
        </aside>
    );
}

export default Sidebar;