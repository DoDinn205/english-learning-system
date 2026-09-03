import { useEffect, useState } from "react";
import { getAllXPHistory, type XPHistory } from "../../api/xpHistory.api";

function XPHistoryPage() {
    const [xpHistories, setXpHistories] = useState<XPHistory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchXPHistory = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await getAllXPHistory();
                setXpHistories(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load XP history"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchXPHistory();
    }, []);

    const formatDateTime = (
        date: string
    ) => {
        return new Date(date).toLocaleString();
    };

    const getSource = (
        xpHistory: XPHistory
    ) => {
        if (xpHistory.lesson) {
            return `Lesson: ${xpHistory.lesson.title}`;
        }
        if (xpHistory.quiz) {
            return `Quiz: ${xpHistory.quiz.title}`;
        }
        return "-";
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
                    XP History
                </h1>
                <p className="text-muted mb-0">
                    Track users XP earning history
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
                                    <th>Source</th>
                                    <th>XP</th>
                                    <th>Reason</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {xpHistories.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="text-center text-muted"
                                        >
                                            No XP history found
                                        </td>
                                    </tr>
                                ) : (
                                    xpHistories.map(
                                        (xpHistory, index) => (
                                            <tr
                                                key={xpHistory.id}
                                            >
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td className="fw-semibold">
                                                    {
                                                        xpHistory.user
                                                            .fullName
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        xpHistory.user
                                                            .email
                                                    }
                                                </td>
                                                <td>
                                                    {getSource(
                                                        xpHistory
                                                    )}
                                                </td>
                                                <td>
                                                    <span className="badge text-bg-success">
                                                        +{
                                                            xpHistory
                                                                .earnedXP
                                                        } XP
                                                    </span>
                                                </td>
                                                <td>
                                                    {
                                                        xpHistory
                                                            .reason
                                                    }
                                                </td>
                                                <td>
                                                    {formatDateTime(
                                                        xpHistory
                                                            .createdAt
                                                    )}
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

export default XPHistoryPage;