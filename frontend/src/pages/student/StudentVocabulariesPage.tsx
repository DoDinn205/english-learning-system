import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { getVocabularies, type Vocabulary } from "../../api/vocabulary.api";
import { getMyVocabularies, startVocabulary, masterVocabulary, type UserVocabulary } from "../../api/userVocabulary.api";

type VocabularyStatus =
    | "NOT_STARTED"
    | "LEARNING"
    | "MASTERED";
interface StudentVocabularyItem extends Vocabulary {
    status: VocabularyStatus;
}
function StudentVocabularyPage() {
    const [vocabularies, setVocabularies] =
        useState<StudentVocabularyItem[]>([]);
    const [selectedVocabulary, setSelectedVocabulary] =
        useState<StudentVocabularyItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] =
        useState<"ALL" | "LEARNING" | "MASTERED">("ALL");
    useEffect(() => {
        fetchVocabularyData();
    }, []);
    const fetchVocabularyData = async () => {
        try {
            setLoading(true);
            setError("");
            const [
                vocabularyResponse,
                userVocabularyResponse
            ] = await Promise.all([
                getVocabularies(),
                getMyVocabularies()
            ]);
            const vocabularyData: Vocabulary[] =
                vocabularyResponse.data || [];
            const userVocabularyData: UserVocabulary[] =
                userVocabularyResponse.data || [];
            const vocabularyStatusMap =
                new Map<string, VocabularyStatus>();
            userVocabularyData.forEach((item) => {
                if (item.status === "MASTERED") {
                    vocabularyStatusMap.set(
                        item.vocabularyId,
                        "MASTERED"
                    );
                } else if (item.status === "LEARNING") {
                    vocabularyStatusMap.set(
                        item.vocabularyId,
                        "LEARNING"
                    );
                }
            });
            const mergedVocabularies =
                vocabularyData.map((item) => ({
                    ...item,
                    status:
                        vocabularyStatusMap.get(item.id) ||
                        "NOT_STARTED"
                }));
            setVocabularies(mergedVocabularies);
            setSelectedVocabulary((current) => {
                if (!current) {
                    return mergedVocabularies[0] || null;
                }
                return (
                    mergedVocabularies.find(
                        item => item.id === current.id
                    ) || null
                );
            });
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load vocabulary"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const handleStartVocabulary = async () => {
        if (!selectedVocabulary) {
            return;
        }
        try {
            setActionLoading(true);
            setError("");
            await startVocabulary(
                selectedVocabulary.id
            );
            await fetchVocabularyData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to start vocabulary"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setActionLoading(false);
        }
    };
    const handleMasterVocabulary = async () => {
        if (!selectedVocabulary) {
            return;
        }
        try {
            setActionLoading(true);
            setError("");
            await masterVocabulary(
                selectedVocabulary.id
            );
            await fetchVocabularyData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to update vocabulary"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setActionLoading(false);
        }
    };
    const filteredVocabularies = useMemo(() => {
        return vocabularies.filter((item) => {
            const keyword =
                search.toLowerCase().trim();
            const matchSearch =
                item.word
                    .toLowerCase()
                    .includes(keyword) ||
                item.meaning
                    .toLowerCase()
                    .includes(keyword);
            const matchFilter =
                filter === "ALL" ||
                item.status === filter;
            return (
                matchSearch &&
                matchFilter
            );
        });
    }, [
        vocabularies,
        search,
        filter
    ]);
    const masteredCount =
        vocabularies.filter(
            item =>
                item.status === "MASTERED"
        ).length;
    const learningCount =
        vocabularies.filter(
            item =>
                item.status === "LEARNING"
        ).length;
    const notStartedCount =
        vocabularies.filter(
            item =>
                item.status === "NOT_STARTED"
        ).length;
    if (loading) {
        return (
            <div className="vocabulary-page-state">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
                <p>
                    Loading vocabulary...
                </p>
            </div>
        );
    }
    if (error && vocabularies.length === 0) {
        return (
            <div className="vocabulary-page-state vocabulary-error">
                <i className="bi bi-exclamation-triangle"></i>
                <h3>
                    Unable to Load Vocabulary
                </h3>
                <p>
                    {error}
                </p>
                <button
                    className="btn btn-primary"
                    onClick={fetchVocabularyData}
                >
                    Try Again
                </button>
            </div>
        );
    }
    return (
        <div className="student-vocabulary-page">
            <div className="vocabulary-header">
                <div>
                    <h1>
                        Vocabulary
                    </h1>
                    <p>
                        Build your English vocabulary
                        one word at a time.
                    </p>
                </div>
            </div>
            <div className="vocabulary-summary-grid">
                <div className="vocabulary-summary-card total">
                    <div className="vocabulary-summary-icon">
                        <i className="bi bi-collection"></i>
                    </div>
                    <div>
                        <span>
                            Total Words
                        </span>
                        <strong>
                            {vocabularies.length}
                        </strong>
                    </div>
                </div>
                <div className="vocabulary-summary-card learning">
                    <div className="vocabulary-summary-icon">
                        <i className="bi bi-book-half"></i>
                    </div>
                    <div>
                        <span>
                            Learning
                        </span>
                        <strong>
                            {learningCount}
                        </strong>
                    </div>
                </div>
                <div className="vocabulary-summary-card mastered">
                    <div className="vocabulary-summary-icon">
                        <i className="bi bi-check-circle"></i>
                    </div>
                    <div>
                        <span>
                            Mastered
                        </span>
                        <strong>
                            {masteredCount}
                        </strong>
                    </div>
                </div>
                <div className="vocabulary-summary-card not-started">
                    <div className="vocabulary-summary-icon">
                        <i className="bi bi-hourglass"></i>
                    </div>
                    <div>
                        <span>
                            Not Started
                        </span>
                        <strong>
                            {notStartedCount}
                        </strong>
                    </div>
                </div>
            </div>
            <div className="vocabulary-layout">
                <div className="vocabulary-list-section">
                    <div className="vocabulary-toolbar">
                        <div className="vocabulary-search">
                            <i className="bi bi-search"></i>
                            <input
                                type="text"
                                placeholder="Search words or meanings..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />
                        </div>
                        <div className="vocabulary-filters">
                            <button
                                className={
                                    filter === "ALL"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setFilter("ALL")
                                }
                            >
                                All
                            </button>
                            <button
                                className={
                                    filter === "LEARNING"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setFilter("LEARNING")
                                }
                            >
                                Learning
                            </button>
                            <button
                                className={
                                    filter === "MASTERED"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setFilter("MASTERED")
                                }
                            >
                                Mastered
                            </button>
                        </div>
                    </div>
                    <div className="vocabulary-list">
                        {filteredVocabularies.length === 0 ? (
                            <div className="vocabulary-empty">
                                <i className="bi bi-search"></i>
                                <h3>
                                    No vocabulary found
                                </h3>
                                <p>
                                    Try changing your search
                                    or filter.
                                </p>
                            </div>
                        ) : (
                            filteredVocabularies.map((item) => (
                                <button
                                    key={item.id}
                                    className={`
                                        vocabulary-list-item
                                        ${selectedVocabulary?.id === item.id
                                            ? "selected"
                                            : ""
                                        }
                                    `}
                                    onClick={() =>
                                        setSelectedVocabulary(item)
                                    }
                                >
                                    <div className="vocabulary-word-info">
                                        <div className="vocabulary-word">
                                            {item.word}
                                        </div>
                                        <div className="vocabulary-meaning">
                                            {item.meaning}
                                        </div>
                                    </div>
                                    <div className="vocabulary-item-status">
                                        {item.status ===
                                            "MASTERED" && (
                                                <i className="bi bi-check-circle-fill mastered"></i>
                                            )}
                                        {item.status ===
                                            "LEARNING" && (
                                                <i className="bi bi-bookmark-fill learning"></i>
                                            )}
                                        {item.status ===
                                            "NOT_STARTED" && (
                                                <i className="bi bi-circle not-started"></i>
                                            )}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>
                <div className="vocabulary-detail-section">
                    {selectedVocabulary ? (
                        <div className="vocabulary-detail-card">
                            <div className="vocabulary-detail-top">
                                <div>
                                    <span className="vocabulary-label">
                                        VOCABULARY
                                    </span>
                                    <h2>
                                        {selectedVocabulary.word}
                                    </h2>
                                    {selectedVocabulary.pronunciation && (
                                        <div className="vocabulary-pronunciation">
                                            /
                                            {selectedVocabulary.pronunciation}
                                            /
                                        </div>
                                    )}
                                </div>
                                <div
                                    className={`
                                        vocabulary-status-badge
                                        ${selectedVocabulary.status.toLowerCase()}
                                    `}
                                >
                                    {selectedVocabulary.status ===
                                        "NOT_STARTED"
                                        ? "Not Started"
                                        : selectedVocabulary.status}
                                </div>
                            </div>
                            <div className="vocabulary-detail-content">
                                <div className="vocabulary-detail-block">
                                    <span>
                                        Meaning
                                    </span>
                                    <p className="vocabulary-main-meaning">
                                        {selectedVocabulary.meaning}
                                    </p>
                                </div>
                                {selectedVocabulary.example && (
                                    <div className="vocabulary-detail-block">
                                        <span>
                                            Example
                                        </span>
                                        <p className="vocabulary-example">
                                            "
                                            {selectedVocabulary.example}
                                            "
                                        </p>
                                    </div>
                                )}
                                <div className="vocabulary-detail-meta">
                                    <div>
                                        <span>
                                            Difficulty
                                        </span>
                                        <div className="difficulty-stars">
                                            {[1, 2, 3, 4, 5].map(
                                                (level) => (
                                                    <i
                                                        key={level}
                                                        className={
                                                            level <=
                                                                selectedVocabulary.difficulty
                                                                ? "bi bi-star-fill active"
                                                                : "bi bi-star"
                                                        }
                                                    ></i>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                                {error && (
                                    <div className="vocabulary-inline-error">
                                        <i className="bi bi-exclamation-circle"></i>

                                        {error}
                                    </div>
                                )}
                                <div className="vocabulary-actions">
                                    {selectedVocabulary.status ===
                                        "NOT_STARTED" && (
                                            <button
                                                className="btn-start-vocabulary"
                                                disabled={actionLoading}
                                                onClick={
                                                    handleStartVocabulary
                                                }
                                            >
                                                {actionLoading ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm"></span>
                                                        Starting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-play-fill"></i>
                                                        Start Learning
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    {selectedVocabulary.status ===
                                        "LEARNING" && (
                                            <button
                                                className="btn-master-vocabulary"
                                                disabled={actionLoading}
                                                onClick={
                                                    handleMasterVocabulary
                                                }
                                            >
                                                {actionLoading ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm"></span>
                                                        Updating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-check-lg"></i>
                                                        Mark as Mastered
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    {selectedVocabulary.status ===
                                        "MASTERED" && (
                                            <div className="vocabulary-mastered-message">
                                                <i className="bi bi-check-circle-fill"></i>
                                                <div>
                                                    <strong>
                                                        Vocabulary Mastered
                                                    </strong>
                                                    <span>
                                                        You have successfully
                                                        mastered this word.
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="vocabulary-no-selection">
                            <i className="bi bi-journal-text"></i>
                            <h3>
                                Select a word
                            </h3>
                            <p>
                                Choose a vocabulary word
                                to view its details.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default StudentVocabularyPage;