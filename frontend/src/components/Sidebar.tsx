import { NavLink } from "react-router-dom";

function Sidebar() {

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    const role = user.role;

    return (
        <div
            className="border-end bg-white"
            id="sidebar-wrapper"
        >
            <div className="sidebar-heading border-bottom bg-light">
                English Learning System
            </div>

            <div className="list-group list-group-flush">

                <NavLink
                    to="/admin"
                    className="list-group-item list-group-item-action"
                >
                    <i className="bi bi-speedometer2 me-2"></i>
                    Dashboard
                </NavLink>

                {role === "ADMIN" && (
                    <>
                        <div className="px-3 pt-3 pb-2 text-muted small">
                            ADMIN MANAGEMENT
                        </div>

                        <NavLink
                            to="/admin/users"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-people me-2"></i>
                            Users
                        </NavLink>

                        <NavLink
                            to="/admin/roles"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-person-badge me-2"></i>
                            Roles
                        </NavLink>

                        <NavLink
                            to="/admin/ranks"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-trophy me-2"></i>
                            Ranks
                        </NavLink>
                    </>
                )}

                {role === "LECTURER" && (
                    <>
                        <div className="px-3 pt-3 pb-2 text-muted small">
                            CONTENT MANAGEMENT
                        </div>

                        <NavLink
                            to="/lecturer/modules"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-collection me-2"></i>
                            Modules
                        </NavLink>

                        <NavLink
                            to="/lecturer/lessons"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-book me-2"></i>
                            Lessons
                        </NavLink>

                        <NavLink
                            to="/lecturer/vocabularies"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-translate me-2"></i>
                            Vocabulary
                        </NavLink>

                        <NavLink
                            to="/lecturer/quizzes"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-question-circle me-2"></i>
                            Quizzes
                        </NavLink>
                    </>
                )}

                {role === "STUDENT" && (
                    <>
                        <div className="px-3 pt-3 pb-2 text-muted small">
                            MY LEARNING
                        </div>

                        <NavLink
                            to="/student/modules"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-collection me-2"></i>
                            Modules
                        </NavLink>

                        <NavLink
                            to="/student/lessons"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-book me-2"></i>
                            Lessons
                        </NavLink>

                        <NavLink
                            to="/student/vocabularies"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-translate me-2"></i>
                            Vocabulary
                        </NavLink>

                        <NavLink
                            to="/student/quizzes"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-question-circle me-2"></i>
                            Quizzes
                        </NavLink>

                        <div className="px-3 pt-3 pb-2 text-muted small">
                            PROGRESS
                        </div>

                        <NavLink
                            to="/student/xp-history"
                            className="list-group-item list-group-item-action"
                        >
                            <i className="bi bi-star me-2"></i>
                            XP History
                        </NavLink>
                    </>
                )}

            </div>
        </div>
    );
}

export default Sidebar;