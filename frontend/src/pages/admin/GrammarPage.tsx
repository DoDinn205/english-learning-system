import { useEffect, useState } from "react";
import { createGrammar, deleteGrammar, getGrammars, updateGrammar, type Grammar, type CreateGrammarData } from "../../api/grammar.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { getMedia, type Media } from "../../api/media.api";

const GrammarPage = () => {
    const [grammars, setGrammars] = useState<Grammar[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [medias, setMedias] = useState<Media[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingGrammar, setEditingGrammar] =
        useState<Grammar | null>(null);

    const [formData, setFormData] =
        useState<CreateGrammarData>({
            lessonId: "",
            title: "",
            explanation: "",
            example: "",
            imageId: null
        });

    const loadData = async () => {
        try {
            setLoading(true);
            const [
                grammarResponse,
                lessonResponse,
                mediaResponse
            ] = await Promise.all([
                getGrammars(),
                getLessons(),
                getMedia()
            ]);
            setGrammars(grammarResponse.data);
            setLessons(lessonResponse.data);
            setMedias(
                mediaResponse?.data ?? []
            );
        } catch (error) {
            console.error(
                "Failed to load data:",
                error
            );
            alert("Failed to load grammars");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadData();
    }, []);

    const handleOpenCreate = () => {
        setEditingGrammar(null);

        setFormData({
            lessonId:
                lessons.length > 0
                    ? lessons[0].id
                    : "",
            title: "",
            explanation: "",
            example: "",
            imageId: null
        });
        setShowModal(true);
    };

    const handleOpenEdit = (
        grammar: Grammar
    ) => {
        setEditingGrammar(grammar);
        setFormData({
            lessonId: grammar.lessonId,
            title: grammar.title,
            explanation: grammar.explanation,
            example: grammar.example ?? "",
            imageId: grammar.imageId ?? null
        });
        setShowModal(true);
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLSelectElement |
            HTMLTextAreaElement
        >
    ) => {
        const {
            name,
            value
        } = e.target;
        setFormData({
            ...formData,
            [name]:
                name === "imageId" &&
                    value === ""
                    ? null
                    : value
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingGrammar) {
                await updateGrammar(
                    editingGrammar.id,
                    formData
                );
                alert(
                    "Update Grammar successfully"
                );
            } else {
                await createGrammar(
                    formData
                );
                alert(
                    "Create Grammar successfully"
                );
            }

            setShowModal(false);
            loadData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    const handleDelete = async (
        id: string
    ) => {
        const confirmed =
            window.confirm(
                "Are you sure you want to delete this Grammar?"
            );
        if (!confirmed) {
            return;
        }
        try {
            await deleteGrammar(id);
            alert(
                "Delete Grammar successfully"
            );
            loadData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Grammar"
            );
        }
    };

    const getLessonTitle = (
        lessonId: string
    ) => {
        const lesson =
            lessons.find(
                (item) =>
                    item.id === lessonId
            );

        return lesson?.title || "-";
    };

    const getGrammarImage = (
        imageId: string | null
    ) => {
        if (!imageId) {
            return null;
        }
        return medias.find(
            (media) =>
                media.id === imageId
        );
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Grammar Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage grammar lessons
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Grammar
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center p-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                                <span className="visually-hidden">
                                    Loading...
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Lesson</th>
                                        <th>Explanation</th>
                                        <th>Example</th>
                                        <th>Image</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {grammars.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="text-center text-muted"
                                            >
                                                No grammars found
                                            </td>
                                        </tr>
                                    ) : (
                                        grammars.map(
                                            (
                                                grammar
                                            ) => {
                                                const image =
                                                    getGrammarImage(
                                                        grammar.imageId
                                                    );
                                                return (
                                                    <tr
                                                        key={
                                                            grammar.id
                                                        }
                                                    >
                                                        <td>
                                                            {
                                                                grammar.title
                                                            }
                                                        </td>
                                                        <td>
                                                            {getLessonTitle(
                                                                grammar.lessonId
                                                            )}
                                                        </td>
                                                        <td>
                                                            <div
                                                                style={{
                                                                    maxWidth:
                                                                        "250px"
                                                                }}
                                                            >
                                                                {
                                                                    grammar.explanation
                                                                }
                                                            </div>
                                                        </td>
                                                        <td>
                                                            {
                                                                grammar.example ||
                                                                "-"
                                                            }
                                                        </td>
                                                        <td>
                                                            {image ? (
                                                                <img
                                                                    src={
                                                                        image.fileUrl
                                                                    }
                                                                    alt={
                                                                        grammar.title
                                                                    }
                                                                    width="80"
                                                                    height="50"
                                                                    className="img-thumbnail"
                                                                    style={{
                                                                        objectFit:
                                                                            "cover"
                                                                    }}
                                                                />
                                                            ) : (
                                                                "-"
                                                            )}
                                                        </td>
                                                        <td className="text-end">
                                                            <div className="d-flex gap-2">
                                                                <button
                                                                    className="btn btn-outline-primary btn-sm"
                                                                    onClick={() =>
                                                                        handleOpenEdit(
                                                                            grammar
                                                                        )
                                                                    }
                                                                >
                                                                    <i className="bi bi-pencil"></i>
                                                                </button>
                                                                <button
                                                                    className="btn btn-outline-danger btn-sm"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            grammar.id
                                                                        )
                                                                    }
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            }
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor:
                            "rgba(0,0,0,0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <form
                                onSubmit={
                                    handleSubmit
                                }
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {editingGrammar
                                            ? "Edit Grammar"
                                            : "Add Grammar"}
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
                                                Title
                                            </label>
                                            <input
                                                type="text"
                                                name="title"
                                                className="form-control"
                                                value={
                                                    formData.title
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Explanation
                                        </label>
                                        <textarea
                                            name="explanation"
                                            className="form-control"
                                            rows={5}
                                            value={
                                                formData.explanation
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
                                                formData.example ??
                                                ""
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        ></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Image
                                        </label>
                                        <select
                                            name="imageId"
                                            className="form-select"
                                            value={
                                                formData.imageId ??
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
                                    {formData.imageId && (
                                        <div className="mb-3">
                                            {getGrammarImage(
                                                formData.imageId
                                            ) && (
                                                    <img
                                                        src={
                                                            getGrammarImage(
                                                                formData.imageId
                                                            )?.fileUrl
                                                        }
                                                        alt="Preview"
                                                        className="img-thumbnail"
                                                        style={{
                                                            maxWidth:
                                                                "200px"
                                                        }}
                                                    />
                                                )}
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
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
                                        {editingGrammar
                                            ? "Update"
                                            : "Create"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GrammarPage;