import { useEffect, useState } from "react";
import { getUserVocabularies, type UserVocabulary } from "../../api/userVocabulary.api";

function UserVocabularyPage() {
    const [userVocabularies, setUserVocabularies] = useState<UserVocabulary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserVocabularies = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await getUserVocabularies();
                setUserVocabularies(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load user vocabularies"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchUserVocabularies();
    }, []);

    const getStatusBadge = (status: string) => {
        if (status === "MASTERED") {
            return "badge text-bg-success";
        }
        if (status === "LEARNING") {
            return "badge text-bg-primary";
        }
        return "badge text-bg-secondary";
    };
    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border" role="status">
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
                    User Vocabulary Progress
                </h1>
                <p className="text-muted mb-0">
                    Monitor users vocabulary learning progress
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
                                    <th>Vocabulary</th>
                                    <th>Meaning</th>
                                    <th>Lesson</th>
                                    <th>Status</th>
                                    <th>Review Count</th>
                                    <th>Next Review</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userVocabularies.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={9}
                                            className="text-center text-muted"
                                        >
                                            No vocabulary progress found
                                        </td>
                                    </tr>
                                ) : (
                                    userVocabularies.map(
                                        (item, index) => (
                                            <tr key={item.id}>
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td className="fw-semibold">
                                                    {item.user.fullName}
                                                </td>
                                                <td>
                                                    {item.user.email}
                                                </td>
                                                <td className="fw-semibold">
                                                    {item.vocabulary.word}
                                                </td>
                                                <td>
                                                    {item.vocabulary.meaning}
                                                </td>
                                                <td>
                                                    {item.vocabulary.lesson.title}
                                                </td>
                                                <td>
                                                    <span
                                                        className={getStatusBadge(
                                                            item.status
                                                        )}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    {item.reviewCount}
                                                </td>
                                                <td>
                                                    {item.nextReviewDate
                                                        ? new Date(
                                                            item.nextReviewDate
                                                        ).toLocaleDateString()
                                                        : "-"}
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

export default UserVocabularyPage;