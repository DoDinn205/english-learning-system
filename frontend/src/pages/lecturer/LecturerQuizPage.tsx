import { useEffect, useMemo, useState } from "react";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { createQuiz, deleteQuiz, getQuizzes, updateQuiz, publishQuiz, unpublishQuiz, type Quiz, type CreateQuizData } from "../../api/quiz.api";

const LecturerQuizPage = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [selectedLessonId, setSelectedLessonId] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);
    const [formData, setFormData] = useState<CreateQuizData>({
        lessonId: "",
        title: "",
        description: "",
        passingScore: 0
    });

    useEffect(() => {
        loadCourses();
    }, []);

    useEffect(() => {
        if (selectedCourseId) {
            loadModules();
        } else {
            setModules([]);
            setLessons([]);
            setSelectedModuleId("");
            setSelectedLessonId("");
        }
    }, [selectedCourseId]);

    useEffect(() => {
        if (selectedModuleId) {
            loadLessons();
        } else {
            setLessons([]);
            setSelectedLessonId("");
        }
    }, [selectedModuleId]);

    useEffect(() => {
        if (selectedLessonId) {
            loadQuizzes();
        } else {
            setQuizzes([]);
        }
    }, [selectedLessonId]);

    const loadCourses = async () => {
        try {
            const response = await getCourses();
            setCourses(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const loadModules = async () => {
        try {
            const response = await getModules();
            setModules(
                response.data.filter(
                    (module: Module) => module.courseId === selectedCourseId
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    const loadLessons = async () => {
        try {
            const response = await getLessons();
            setLessons(
                response.data.filter(
                    (lesson: Lesson) => lesson.moduleId === selectedModuleId
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    const loadQuizzes = async () => {
        try {
            setLoading(true);
            const response = await getQuizzes();
            setQuizzes(
                response.data.filter(
                    (quiz: Quiz) => quiz.lessonId === selectedLessonId
                )
            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredQuizzes = useMemo(() => {
        const keyword = search.toLowerCase().trim();
        if (!keyword) return quizzes;
        return quizzes.filter(
            quiz =>
                quiz.title.toLowerCase().includes(keyword) ||
                (quiz.description || "").toLowerCase().includes(keyword)
        );
    }, [quizzes, search]);

    const handleOpenCreate = () => {
        setEditingQuiz(null);
        setFormData({
            lessonId: selectedLessonId,
            title: "",
            description: "",
            passingScore: 0
        });
        setShowModal(true);
    };

    const handleOpenEdit = (quiz: Quiz) => {
        if (quiz.isPublished) {
            alert("Cannot edit a published Quiz");
            return;
        }
        setEditingQuiz(quiz);
        setFormData({
            lessonId: quiz.lessonId,
            title: quiz.title,
            description: quiz.description || "",
            passingScore: quiz.passingScore
        });
        setShowModal(true);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        let newValue: string | number = value;
        if (name === "passingScore") {
            newValue = Number(value);
        }
        setFormData({
            ...formData,
            [name]: newValue
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingQuiz) {
                await updateQuiz(editingQuiz.id, formData);
                alert("Update Quiz successfully");
            } else {
                await createQuiz(formData);
                alert("Create Quiz successfully");
            }
            setShowModal(false);
            loadQuizzes();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    const handleDelete = async (quiz: Quiz) => {
        if (quiz.isPublished) {
            alert("Cannot delete a published Quiz");
            return;
        }
        const confirmed = window.confirm(
            `Are you sure you want to delete "${quiz.title}"?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteQuiz(quiz.id);
            alert("Delete Quiz successfully");
            loadQuizzes();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Quiz"
            );
        }
    };

    const handlePublish = async (quiz: Quiz) => {
        try {
            if (quiz.isPublished) {
                await unpublishQuiz(quiz.id);
                alert("Unpublish Quiz successfully");
            } else {
                await publishQuiz(quiz.id);
                alert("Publish Quiz successfully");
            }
            loadQuizzes();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to update Quiz status"
            );
        }
    };

    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Manage Quiz</h1>
                    <p>Manage quizzes for each lesson</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                    disabled={!selectedLessonId}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Quiz
                </button>
            </div>

            <div className="card mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={selectedCourseId}
                                onChange={e => {
                                    setSelectedCourseId(e.target.value);
                                    setSearch("");
                                }}
                            >
                                <option value="">-- Select Course --</option>
                                {courses.map(course => (
                                    <option key={course.id} value={course.id}>
                                        {course.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={selectedModuleId}
                                onChange={e => {
                                    setSelectedModuleId(e.target.value);
                                    setSearch("");
                                }}
                                disabled={!selectedCourseId}
                            >
                                <option value="">-- Select Module --</option>
                                {modules.map(module => (
                                    <option key={module.id} value={module.id}>
                                        {module.orderIndex}. {module.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={selectedLessonId}
                                onChange={e => {
                                    setSelectedLessonId(e.target.value);
                                    setSearch("");
                                }}
                                disabled={!selectedModuleId}
                            >
                                <option value="">-- Select Lesson --</option>
                                {lessons.map(lesson => (
                                    <option key={lesson.id} value={lesson.id}>
                                        {lesson.orderIndex}. {lesson.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search quizzes..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                disabled={!selectedLessonId}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading quizzes...</p>
                </div>
            ) : !selectedLessonId ? (
                <div className="student-empty-state">
                    <p>Select Course → Module → Lesson to manage Quiz.</p>
                </div>
            ) : filteredQuizzes.length === 0 ? (
                <div className="student-empty-state">
                    <p>No quizzes found.</p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredQuizzes.map(quiz => (
                        <div
                            className="student-course-card"
                            key={quiz.id}
                        >
                            <div className="student-course-card-content">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <h3>{quiz.title}</h3>
                                    <span
                                        className={`badge ${
                                            quiz.isPublished
                                                ? "bg-success"
                                                : "bg-secondary"
                                        }`}
                                    >
                                        {quiz.isPublished
                                            ? "Published"
                                            : "Unpublished"}
                                    </span>
                                </div>

                                <p>
                                    {quiz.description ||
                                        "No description"}
                                </p>

                                <p>
                                    <strong>Passing Score:</strong>{" "}
                                    {quiz.passingScore}
                                </p>

                                <div className="student-course-card-actions">
                                    {!quiz.isPublished && (
                                        <>
                                            <button
                                                className="student-secondary-btn"
                                                onClick={() =>
                                                    handleOpenEdit(quiz)
                                                }
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="student-danger-btn"
                                                onClick={() =>
                                                    handleDelete(quiz)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}

                                    <button
                                        className="btn btn-outline-primary btn-sm"
                                        onClick={() =>
                                            handlePublish(quiz)
                                        }
                                    >
                                        {quiz.isPublished
                                            ? "Unpublish"
                                            : "Publish"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="student-modal-overlay">
                    <div className="student-modal">
                        <div className="student-modal-header">
                            <h2>
                                {editingQuiz
                                    ? "Edit Quiz"
                                    : "Add Quiz"}
                            </h2>
                            <button
                                onClick={() =>
                                    setShowModal(false)
                                }
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="student-form-group">
                                <label>Lesson</label>
                                <select
                                    name="lessonId"
                                    value={formData.lessonId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select Lesson
                                    </option>
                                    {lessons.map(lesson => (
                                        <option
                                            key={lesson.id}
                                            value={lesson.id}
                                        >
                                            {lesson.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="student-form-group">
                                <label>Title</label>
                                <input
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description || ""}
                                    onChange={handleChange}
                                    rows={4}
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Passing Score</label>
                                <input
                                    type="number"
                                    name="passingScore"
                                    min="0"
                                    max="100"
                                    value={formData.passingScore}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="student-modal-actions">
                                <button
                                    type="button"
                                    className="student-secondary-btn"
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
                                        ? "Update"
                                        : "Create"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LecturerQuizPage;