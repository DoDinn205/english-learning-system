import { useEffect, useState } from "react";
import { createQuiz, deleteQuiz, getQuizzes, updateQuiz, type Quiz, type CreateQuizData } from "../../api/quiz.api";
import { getLessons, type Lesson } from "../../api/lesson.api";

function QuizzesPage() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);
    const [formData, setFormData] = useState<CreateQuizData>({
        lessonId: "",
        title: "",
        description: "",
        passingScore: 0
    });
    const fetchData = async () => {
        try {
            setLoading(true);
            const [quizzesResponse, lessonsResponse] = await Promise.all([
                getQuizzes(),
                getLessons()
            ]);
            setQuizzes(quizzesResponse.data);
            setLessons(lessonsResponse.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load quizzes");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);
    const handleOpenCreate = () => {
        setEditingQuiz(null);
        setFormData({
            lessonId: lessons.length > 0 ? lessons[0].id : "",
            title: "",
            description: "",
            passingScore: 0
        });
        setShowModal(true);
    };
    const handleOpenEdit = (quiz: Quiz) => {
        setEditingQuiz(quiz);
        setFormData({
            lessonId: quiz.lessonId,
            title: quiz.title,
            description: quiz.description,
            passingScore: quiz.passingScore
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
        let newValue: string | number = value;
        if (name === "passingScore") {
            newValue = Number(value);
        }
        setFormData({
            ...formData,
            [name]: newValue
        });
    };
    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingQuiz) {
                await updateQuiz(
                    editingQuiz.id,
                    formData
                );
                alert("Update Quiz successfully");
            } else {
                await createQuiz(
                    formData
                );
                alert("Create Quiz successfully");
            }
            setShowModal(false);
            fetchData();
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
        const confirmed = window.confirm(
            "Are you sure you want to delete this Quiz?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteQuiz(id);
            alert("Delete Quiz successfully");
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Quiz"
            );
        }
    };

    const getLessonTitle = (
        lessonId: string
    ) => {
        const lesson = lessons.find(
            (item) => item.id === lessonId
        );
        return lesson?.title || "-";
    };
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Quiz Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage learning quizzes
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Quiz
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
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Lesson</th>
                                        <th>Description</th>
                                        <th>Passing Score</th>
                                        <th>Status</th>
                                        <th className="text-end">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {quizzes.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="text-center text-muted py-4"
                                            >
                                                No quizzes found
                                            </td>
                                        </tr>
                                    ) : (
                                        quizzes.map(
                                            (quiz) => (
                                                <tr key={quiz.id}>
                                                    <td>
                                                        {quiz.title}
                                                    </td>
                                                    <td>
                                                        {getLessonTitle(
                                                            quiz.lessonId
                                                        )}
                                                    </td>
                                                    <td>
                                                        {quiz.description || "-"}
                                                    </td>
                                                    <td>
                                                        {quiz.passingScore}
                                                    </td>
                                                    <td>
                                                        {quiz.isPublished ? (
                                                            <span className="badge bg-success">
                                                                Published
                                                            </span>
                                                        ) : (
                                                            <span className="badge bg-secondary">
                                                                Draft
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="text-end">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            disabled={quiz.isPublished}
                                                            onClick={() =>
                                                                handleOpenEdit(
                                                                    quiz
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            disabled={quiz.isPublished}
                                                            onClick={() =>
                                                                handleDelete(
                                                                    quiz.id
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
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
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form
                                onSubmit={handleSubmit}
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {editingQuiz
                                            ? "Edit Quiz"
                                            : "Add Quiz"
                                        }
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Lesson
                                        </label>
                                        <select
                                            name="lessonId"
                                            className="form-select"
                                            value={formData.lessonId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Select lesson
                                            </option>
                                            {lessons.map(
                                                (lesson) => (
                                                    <option
                                                        key={lesson.id}
                                                        value={lesson.id}
                                                    >
                                                        {lesson.title}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            name="title"
                                            className="form-control"
                                            value={formData.title}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Description
                                        </label>
                                        <textarea
                                            name="description"
                                            className="form-control"
                                            rows={3}
                                            value={formData.description || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Passing Score
                                        </label>
                                        <input
                                            type="number"
                                            name="passingScore"
                                            className="form-control"
                                            min="0"
                                            max="100"
                                            value={formData.passingScore}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        {editingQuiz
                                            ? "Update Quiz"
                                            : "Create Quiz"
                                        }
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default QuizzesPage;