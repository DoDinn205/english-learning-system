import { useEffect, useState } from "react";
import { getUserLessonProgresses, type UserLessonProgress } from "../../api/userLessonProgress.api";

function UserLessonProgressPage() {
    const [progresses, setProgresses] = useState<UserLessonProgress[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProgresses = async () => {
            try {
                setLoading(true);
                setError("");
                const response =
                    await getUserLessonProgresses();
                setProgresses(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load lesson progress"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchProgresses();
    }, []);

    const getStatusBadgeClass = (
        status: string
    ) => {
        switch (status) {
            case "COMPLETED":
                return "badge text-bg-success";

            case "LEARNING":
                return "badge text-bg-primary";

            default:
                return "badge text-bg-secondary";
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
                    User Lesson Progress
                </h1>
                <p className="text-muted mb-0">
                    Monitor users' learning progress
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
                                    <th>Lesson</th>
                                    <th>Status</th>
                                    <th>Completed At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {progresses.length > 0 ? (
                                    progresses.map(
                                        (progress, index) => (
                                            <tr
                                                key={
                                                    progress.id
                                                }
                                            >
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td className="fw-semibold">
                                                    {
                                                        progress.user
                                                            .fullName
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        progress.user
                                                            .email
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        progress.lesson
                                                            .title
                                                    }
                                                </td>
                                                <td>
                                                    <span
                                                        className={getStatusBadgeClass(
                                                            progress.status
                                                        )}
                                                    >
                                                        {
                                                            progress.status
                                                        }
                                                    </span>
                                                </td>
                                                <td>
                                                    {progress.completedAt
                                                        ? new Date(
                                                            progress.completedAt
                                                        ).toLocaleString()
                                                        : "-"}
                                                </td>
                                            </tr>
                                        )
                                    )
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center text-muted py-4"
                                        >
                                            No lesson progress found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserLessonProgressPage;