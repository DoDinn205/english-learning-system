import { useEffect, useState } from "react";
import { getStudentDashboard, type StudentDashboard } from "../../api/studentDashboard.api";

function StudentDashboardPage() {
    const [dashboard, setDashboard] =
        useState<StudentDashboard | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");
                const data = await getStudentDashboard();
                setDashboard(data);
            } catch (error) {
                setError("Failed to load dashboard");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);
    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading dashboard...
            </div>
        );
    }
    if (error) {
        return (
            <div className="dashboard-error">
                {error}
            </div>
        );
    }
    if (!dashboard) {
        return null;
    }
    const {
        user,
        statistics,
        courseProgress,
        recentActivities
    } = dashboard;
    return (
        <div className="student-dashboard">
            <div className="student-dashboard-header">
                <div>
                    <h1>
                        Welcome back, {user.fullName}!
                    </h1>
                    <p>
                        Keep learning and improve your English every day.
                    </p>
                </div>
                <div className="student-rank-card">
                    <div className="student-rank-icon">
                        <i className="bi bi-trophy-fill"></i>
                    </div>
                    <div>
                        <div className="student-rank-label">
                            Current Rank
                        </div>
                        <div className="student-rank-name">
                            {user.rank?.name || "No Rank"}
                        </div>
                    </div>
                </div>
            </div>
            <div className="student-statistics">
                <div className="student-stat-card">
                    <div className="student-stat-icon">
                        <i className="bi bi-star-fill"></i>
                    </div>
                    <div>
                        <div className="student-stat-value">
                            {statistics.totalXP}
                        </div>
                        <div className="student-stat-label">
                            Total XP
                        </div>
                    </div>
                </div>
                <div className="student-stat-card">
                    <div className="student-stat-icon">
                        <i className="bi bi-book-fill"></i>
                    </div>
                    <div>
                        <div className="student-stat-value">
                            {statistics.completedLessons}
                        </div>
                        <div className="student-stat-label">
                            Completed Lessons
                        </div>
                    </div>
                </div>
                <div className="student-stat-card">
                    <div className="student-stat-icon">
                        <i className="bi bi-patch-check-fill"></i>
                    </div>
                    <div>
                        <div className="student-stat-value">
                            {statistics.completedQuizzes}
                        </div>
                        <div className="student-stat-label">
                            Completed Quizzes
                        </div>
                    </div>
                </div>
                <div className="student-stat-card">
                    <div className="student-stat-icon">
                        <i className="bi bi-bar-chart-fill"></i>
                    </div>
                    <div>
                        <div className="student-stat-value">
                            {courseProgress.length}
                        </div>
                        <div className="student-stat-label">
                            Enrolled Courses
                        </div>
                    </div>
                </div>
            </div>
            <div className="student-dashboard-content">
                <div className="student-dashboard-left">
                    <div className="student-dashboard-section">
                        <div className="student-section-header">
                            <div>
                                <h2>My Learning Progress</h2>
                                <p>
                                    Track your progress in enrolled courses
                                </p>
                            </div>
                        </div>
                        {courseProgress.length === 0 ? (
                            <div className="student-empty-state">
                                <i className="bi bi-book"></i>
                                <p>
                                    You have not enrolled in any courses yet.
                                </p>
                            </div>
                        ) : (
                            <div className="course-progress-list">
                                {courseProgress.map(
                                    (course) => (
                                        <div
                                            className="course-progress-item"
                                            key={course.id}
                                        >
                                            <div className="course-progress-top">
                                                <div>
                                                    <h3>
                                                        {course.title}
                                                    </h3>
                                                    <span>
                                                        {course.completedLessons}
                                                        {" / "}
                                                        {course.totalLessons}
                                                        {" lessons completed"}
                                                    </span>
                                                </div>
                                                <strong>
                                                    {course.progress}%
                                                </strong>
                                            </div>
                                            <div className="course-progress-bar">
                                                <div
                                                    className="course-progress-value"
                                                    style={{
                                                        width:
                                                            `${course.progress}%`
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className="student-dashboard-right">
                    <div className="student-dashboard-section">
                        <div className="student-section-header">
                            <div>
                                <h2>Recent Activities</h2>
                                <p>
                                    Your latest learning activities
                                </p>
                            </div>
                        </div>
                        {recentActivities.length === 0 ? (
                            <div className="student-empty-state">
                                <i className="bi bi-clock-history"></i>
                                <p>
                                    No recent activities yet.
                                </p>
                            </div>
                        ) : (
                            <div className="student-activity-list">
                                {recentActivities.map(
                                    (activity) => (
                                        <div
                                            className="student-activity-item"
                                            key={activity.id}
                                        >
                                            <div className="student-activity-icon">
                                                <i className={
                                                    activity.lesson
                                                        ? "bi bi-book-fill"
                                                        : "bi bi-patch-check-fill"
                                                }></i>
                                            </div>
                                            <div className="student-activity-info">
                                                <div className="student-activity-title">
                                                    {activity.lesson?.title ||
                                                        activity.quiz?.title ||
                                                        activity.reason}
                                                </div>
                                                <div className="student-activity-reason">
                                                    {activity.reason}
                                                </div>
                                                <div className="student-activity-time">
                                                    {new Date(
                                                        activity.createdAt
                                                    ).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="student-activity-xp">
                                                +{activity.earnedXP} XP
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentDashboardPage;