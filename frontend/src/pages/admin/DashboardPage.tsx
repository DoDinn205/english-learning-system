import { useEffect, useState } from "react";
import { getDashboard, type DashboardData } from "../../api/adminDashboard.api";

function DashboardPage() {
    const [dashboard, setDashboard] =
        useState<DashboardData | null>(null);
    const [loading, setLoading] =
        useState(true);
    const [error, setError] =
        useState("");
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");
                const response =
                    await getDashboard();
                setDashboard(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);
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
    if (!dashboard) {
        return null;
    }
    const {
        overview,
        lessonProgress,
        vocabularyProgress,
        courseStatistics,
        topUsers
    } = dashboard;

    return (
        <div>
            <div className="mb-4">
                <h1 className="h2 mb-1">
                    Dashboard
                </h1>
                <p className="text-muted mb-0">
                    Overview of your learning platform
                </p>
            </div>
            <div className="row g-4 mb-4">
                <div className="col-xl-3 col-md-6">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Total Users
                                    </p>
                                    <h3 className="mb-0">
                                        {overview.totalUsers}
                                    </h3>
                                </div>
                                <i className="bi bi-people fs-1 text-primary"></i>
                            </div>
                            <small className="text-muted">
                                {overview.totalStudents} Students
                                {" · "}
                                {overview.totalLecturers} Lecturers
                            </small>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Total Courses
                                    </p>
                                    <h3 className="mb-0">
                                        {overview.totalCourses}
                                    </h3>
                                </div>
                                <i className="bi bi-journal-bookmark fs-1 text-success"></i>
                            </div>
                            <small className="text-muted">
                                {courseStatistics.published} Published
                            </small>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Enrollments
                                    </p>
                                    <h3 className="mb-0">
                                        {overview.totalEnrollments}
                                    </h3>
                                </div>
                                <i className="bi bi-person-check fs-1 text-warning"></i>
                            </div>
                            <small className="text-muted">
                                Total course enrollments
                            </small>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        Quiz Attempts
                                    </p>
                                    <h3 className="mb-0">
                                        {overview.totalQuizAttempts}
                                    </h3>
                                </div>
                                <i className="bi bi-patch-question fs-1 text-danger"></i>
                            </div>
                            <small className="text-muted">
                                {overview.totalQuizzes} Quizzes
                            </small>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row g-4 mb-4">
                <div className="col-lg-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title mb-4">
                                Lesson Progress
                            </h5>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Learning</span>
                                <span className="fw-semibold">
                                    {lessonProgress.learning}
                                </span>
                            </div>
                            <div className="progress mb-3">
                                <div
                                    className="progress-bar"
                                    style={{
                                        width:
                                            lessonProgress.total > 0
                                                ? `${(lessonProgress.learning / lessonProgress.total) * 100}%`
                                                : "0%"
                                    }}
                                ></div>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Completed</span>
                                <span className="fw-semibold">
                                    {lessonProgress.completed}
                                </span>
                            </div>
                            <div className="progress">
                                <div
                                    className="progress-bar bg-success"
                                    style={{
                                        width:
                                            lessonProgress.total > 0
                                                ? `${(lessonProgress.completed / lessonProgress.total) * 100}%`
                                                : "0%"
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title mb-4">
                                Vocabulary Progress
                            </h5>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Learning</span>
                                <span className="fw-semibold">
                                    {vocabularyProgress.learning}
                                </span>
                            </div>
                            <div className="progress mb-3">
                                <div
                                    className="progress-bar bg-warning"
                                    style={{
                                        width:
                                            vocabularyProgress.total > 0
                                                ? `${(vocabularyProgress.learning / vocabularyProgress.total) * 100}%`
                                                : "0%"
                                    }}
                                ></div>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Mastered</span>
                                <span className="fw-semibold">
                                    {vocabularyProgress.mastered}
                                </span>
                            </div>
                            <div className="progress">
                                <div
                                    className="progress-bar bg-success"
                                    style={{
                                        width:
                                            vocabularyProgress.total > 0
                                                ? `${(vocabularyProgress.mastered / vocabularyProgress.total) * 100}%`
                                                : "0%"
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title mb-4">
                                Course Statistics
                            </h5>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <span>
                                    <i className="bi bi-check-circle me-2 text-success"></i>
                                    Published
                                </span>
                                <span className="fw-semibold">
                                    {courseStatistics.published}
                                </span>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>
                                    <i className="bi bi-file-earmark me-2 text-secondary"></i>
                                    Unpublished
                                </span>
                                <span className="fw-semibold">
                                    {courseStatistics.unpublished}
                                </span>
                            </div>
                            <hr />
                            <div className="row text-center">
                                <div className="col-4">
                                    <h5>
                                        {overview.totalLessons}
                                    </h5>
                                    <small className="text-muted">
                                        Lessons
                                    </small>
                                </div>
                                <div className="col-4">
                                    <h5>
                                        {overview.totalQuizzes}
                                    </h5>
                                    <small className="text-muted">
                                        Quizzes
                                    </small>
                                </div>
                                <div className="col-4">
                                    <h5>
                                        {overview.totalQuizAttempts}
                                    </h5>
                                    <small className="text-muted">
                                        Attempts
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h5 className="card-title mb-1">
                                Top Users
                            </h5>
                            <p className="text-muted mb-0">
                                Users with the highest XP
                            </p>
                        </div>
                        <i className="bi bi-trophy fs-3 text-warning"></i>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Top</th>
                                    <th>User</th>
                                    <th>Email</th>
                                    <th>Rank</th>
                                    <th className="text-end">
                                        Total XP
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {topUsers.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="text-center text-muted"
                                        >
                                            No users found
                                        </td>
                                    </tr>
                                ) : (
                                    topUsers.map(
                                        (user, index) => (
                                            <tr key={user.id}>
                                                <td>
                                                    <span className="fw-semibold">
                                                        {index + 1}
                                                    </span>
                                                </td>
                                                <td className="fw-semibold">
                                                    {user.fullName}
                                                </td>
                                                <td>
                                                    {user.email}
                                                </td>
                                                <td>
                                                    {user.rank ? (
                                                        <span className="badge text-bg-primary">
                                                            {user.rank.name}
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted">
                                                            No Rank
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="text-end">
                                                    <span className="fw-bold">
                                                        {user.totalXP} XP
                                                    </span>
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
        </div>
    );
}

export default DashboardPage;