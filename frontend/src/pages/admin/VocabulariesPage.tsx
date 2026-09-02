import { useEffect, useState } from "react";
import { getVocabularies, createVocabulary, updateVocabulary, deleteVocabulary, type Vocabulary, type CreateVocabularyData } from "../../api/vocabulary.api";
import { getLessons } from "../../api/lesson.api";
import { getMedia, type Media } from "../../api/media.api";

interface Lesson {
    id: string;
    title: string;
}

function VocabulariesPage() {
    const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [medias, setMedias] = useState<Media[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedVocabulary, setSelectedVocabulary] =
        useState<Vocabulary | null>(null);

    const [formData, setFormData] =
        useState<CreateVocabularyData>({
            lessonId: "",
            word: "",
            pronunciation: "",
            meaning: "",
            example: "",
            audioUrl: "",
            imageId: "",
            difficulty: 1
        });

    const loadData = async () => {
        try {
            setLoading(true);
            const [
                vocabulariesResponse,
                lessonsResponse,
                mediaResponse
            ] = await Promise.all([
                getVocabularies(),
                getLessons(),
                getMedia()
            ]);
            setVocabularies(
                vocabulariesResponse.data
            );
            setLessons(
                lessonsResponse.data
            );
            setMedias(
                mediaResponse.data
            );
        } catch (error) {
            console.error(
                "Failed to load vocabularies:",
                error
            );
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadData();
    }, []);

    const handleAdd = () => {
        setSelectedVocabulary(null);
        setFormData({
            lessonId: "",
            word: "",
            pronunciation: "",
            meaning: "",
            example: "",
            audioUrl: "",
            imageId: "",
            difficulty: 1
        });
        setShowModal(true);
    };

    const handleEdit = (
        vocabulary: Vocabulary
    ) => {
        setSelectedVocabulary(vocabulary);
        setFormData({
            lessonId: vocabulary.lessonId,
            word: vocabulary.word,
            pronunciation:
                vocabulary.pronunciation || "",
            meaning: vocabulary.meaning,
            example:
                vocabulary.example || "",
            audioUrl:
                vocabulary.audioUrl || "",
            imageId:
                vocabulary.imageId || "",
            difficulty:
                vocabulary.difficulty || 1
        });

        setShowModal(true);
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLTextAreaElement |
            HTMLSelectElement
        >
    ) => {
        const {
            name,
            value
        } = e.target;
        setFormData({
            ...formData,
            [name]:
                name === "difficulty"
                    ? Number(value)
                    : value
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                pronunciation:
                    formData.pronunciation || null,
                example:
                    formData.example || null,
                audioUrl:
                    formData.audioUrl || null,
                imageId:
                    formData.imageId || null
            };
            if (selectedVocabulary) {
                await updateVocabulary(
                    selectedVocabulary.id,
                    submitData
                );
            } else {
                await createVocabulary(
                    submitData
                );
            }
            setShowModal(false);
            await loadData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    const handleDeleteClick = (
        vocabulary: Vocabulary
    ) => {
        setSelectedVocabulary(
            vocabulary
        );
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!selectedVocabulary) {
            return;
        }
        try {
            await deleteVocabulary(
                selectedVocabulary.id
            );
            setShowDeleteModal(false);
            setSelectedVocabulary(null);
            await loadData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete vocabulary"
            );
        }
    };

    const getLessonTitle = (
        lessonId: string
    ) => {
        const lesson = lessons.find(
            (item) =>
                item.id === lessonId
        );
        return lesson
            ? lesson.title
            : "Unknown Lesson";
    };

    const getMediaById = (
        mediaId?: string | null
    ) => {
        if (!mediaId) {
            return null;
        }
        return medias.find(
            (media) =>
                media.id === mediaId
        );
    };
    const selectedMedia = getMediaById(
        formData.imageId
    );
    const filteredVocabularies =
        vocabularies.filter(
            (vocabulary) =>
                vocabulary.word
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||
                vocabulary.meaning
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
        );
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Vocabulary Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage vocabulary for lessons
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Vocabulary
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="row mb-4">
                        <div className="col-md-5">
                            <div className="input-group">
                                <span className="input-group-text bg-white">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search vocabulary..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Word</th>
                                    <th>Meaning</th>
                                    <th>Lesson</th>
                                    <th>Difficulty</th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center py-4"
                                        >
                                            <div
                                                className="spinner-border spinner-border-sm me-2"
                                                role="status"
                                            ></div>
                                            Loading...
                                        </td>
                                    </tr>
                                ) : filteredVocabularies.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center text-muted py-4"
                                        >
                                            No vocabulary found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredVocabularies.map(
                                        (vocabulary) => {
                                            const media =
                                                getMediaById(
                                                    vocabulary.imageId
                                                );

                                            return (
                                                <tr
                                                    key={
                                                        vocabulary.id
                                                    }
                                                >
                                                    <td>
                                                        {media ? (
                                                            <img
                                                                src={
                                                                    media.fileUrl
                                                                }
                                                                alt={
                                                                    vocabulary.word
                                                                }
                                                                style={{
                                                                    width: "50px",
                                                                    height: "50px",
                                                                    objectFit: "cover"
                                                                }}
                                                                className="rounded"
                                                            />
                                                        ) : (
                                                            <div
                                                                className="d-flex align-items-center justify-content-center bg-light rounded"
                                                                style={{
                                                                    width: "50px",
                                                                    height: "50px"
                                                                }}
                                                            >
                                                                <i className="bi bi-image text-muted"></i>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div className="fw-semibold">
                                                            {
                                                                vocabulary.word
                                                            }
                                                        </div>
                                                        {vocabulary.pronunciation && (
                                                            <small className="text-muted">
                                                                /
                                                                {
                                                                    vocabulary.pronunciation
                                                                }
                                                                /
                                                            </small>
                                                        )}
                                                    </td>
                                                    <td>
                                                        {
                                                            vocabulary.meaning
                                                        }
                                                    </td>
                                                    <td>
                                                        {getLessonTitle(
                                                            vocabulary.lessonId
                                                        )}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {
                                                                vocabulary.difficulty
                                                            }
                                                            /5
                                                        </span>
                                                    </td>
                                                    <td className="text-end">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() =>
                                                                handleEdit(
                                                                    vocabulary
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDeleteClick(
                                                                    vocabulary
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor:
                            "rgba(0, 0, 0, 0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {selectedVocabulary
                                        ? "Edit Vocabulary"
                                        : "Add Vocabulary"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() =>
                                        setShowModal(
                                            false
                                        )
                                    }
                                ></button>
                            </div>
                            <form
                                onSubmit={
                                    handleSubmit
                                }
                            >
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Lesson
                                            </label>
                                            <select
                                                name="lessonId"
                                                className="form-select"
                                                value={
                                                    formData.lessonId
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            >
                                                <option value="">
                                                    Select Lesson
                                                </option>
                                                {lessons.map(
                                                    (
                                                        lesson
                                                    ) => (
                                                        <option
                                                            key={
                                                                lesson.id
                                                            }
                                                            value={
                                                                lesson.id
                                                            }
                                                        >
                                                            {
                                                                lesson.title
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Word
                                            </label>
                                            <input
                                                type="text"
                                                name="word"
                                                className="form-control"
                                                value={
                                                    formData.word
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Pronunciation
                                            </label>
                                            <input
                                                type="text"
                                                name="pronunciation"
                                                className="form-control"
                                                placeholder="Example: hæp.i"
                                                value={
                                                    formData.pronunciation ||
                                                    ""
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Difficulty
                                            </label>
                                            <select
                                                name="difficulty"
                                                className="form-select"
                                                value={
                                                    formData.difficulty
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                            >
                                                <option value={1}>
                                                    1 - Very Easy
                                                </option>
                                                <option value={2}>
                                                    2 - Easy
                                                </option>
                                                <option value={3}>
                                                    3 - Medium
                                                </option>
                                                <option value={4}>
                                                    4 - Hard
                                                </option>
                                                <option value={5}>
                                                    5 - Very Hard
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Meaning
                                        </label>
                                        <textarea
                                            name="meaning"
                                            className="form-control"
                                            rows={3}
                                            value={
                                                formData.meaning
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        ></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Example
                                        </label>
                                        <textarea
                                            name="example"
                                            className="form-control"
                                            rows={3}
                                            value={
                                                formData.example ||
                                                ""
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        ></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Audio URL
                                        </label>
                                        <input
                                            type="text"
                                            name="audioUrl"
                                            className="form-control"
                                            value={
                                                formData.audioUrl ||
                                                ""
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Image
                                        </label>
                                        <select
                                            name="imageId"
                                            className="form-select"
                                            value={
                                                formData.imageId ||
                                                ""
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        >
                                            <option value="">
                                                No Image
                                            </option>
                                            {medias.map(
                                                (
                                                    media
                                                ) => (
                                                    <option
                                                        key={
                                                            media.id
                                                        }
                                                        value={
                                                            media.id
                                                        }
                                                    >
                                                        {
                                                            media.fileName
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>

                                    {selectedMedia && (
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Image Preview
                                            </label>
                                            <div>
                                                <img
                                                    src={
                                                        selectedMedia.fileUrl
                                                    }
                                                    alt={
                                                        selectedMedia.fileName
                                                    }
                                                    className="img-thumbnail"
                                                    style={{
                                                        maxWidth: "250px",
                                                        maxHeight: "200px",
                                                        objectFit: "cover"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-light"
                                        onClick={() =>
                                            setShowModal(
                                                false
                                            )
                                        }
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        {selectedVocabulary
                                            ? "Update"
                                            : "Create"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {showDeleteModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor:
                            "rgba(0, 0, 0, 0.5)"
                    }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Delete Vocabulary
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() =>
                                        setShowDeleteModal(
                                            false
                                        )
                                    }
                                ></button>
                            </div>
                            <div className="modal-body">
                                Are you sure you want to
                                delete{" "}
                                <strong>
                                    {
                                        selectedVocabulary?.word
                                    }
                                </strong>
                                ?
                            </div>
                            <div className="modal-footer">
                                <button
                                    className="btn btn-light"
                                    onClick={() =>
                                        setShowDeleteModal(
                                            false
                                        )
                                    }
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={
                                        handleDelete
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default VocabulariesPage;