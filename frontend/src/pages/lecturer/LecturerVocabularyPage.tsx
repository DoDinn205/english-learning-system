import { useEffect, useState } from "react";
import axios from "axios";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { getVocabularies, createVocabulary, updateVocabulary, deleteVocabulary, type Vocabulary, type CreateVocabularyData } from "../../api/vocabulary.api";

function LecturerVocabularyPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [selectedLessonId, setSelectedLessonId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingVocabulary, setEditingVocabulary] = useState<Vocabulary | null>(null);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState<CreateVocabularyData>({
        lessonId: "",
        word: "",
        pronunciation: "",
        meaning: "",
        example: "",
        audioUrl: "",
        imageId: null,
        difficulty: 1
    });
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");
            const [coursesResponse, modulesResponse, lessonsResponse, vocabularyResponse] =
                await Promise.all([
                    getCourses(),
                    getModules(),
                    getLessons(),
                    getVocabularies()
                ]);
            setCourses(coursesResponse.data);
            setModules(modulesResponse.data);
            setLessons(lessonsResponse.data);
            setVocabularies(vocabularyResponse.data);
            if (!selectedCourseId && coursesResponse.data.length > 0) {
                setSelectedCourseId(coursesResponse.data[0].id);
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load vocabularies"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const courseModules = modules.filter(
        (module) => module.courseId === selectedCourseId
    );
    const moduleLessons = lessons.filter(
        (lesson) => lesson.moduleId === selectedModuleId
    );
    const lessonVocabularies = vocabularies
        .filter((vocabulary) => vocabulary.lessonId === selectedLessonId)
        .filter((vocabulary) => {
            const keyword = search.toLowerCase().trim();
            if (!keyword) {
                return true;
            }
            return (
                vocabulary.word.toLowerCase().includes(keyword) ||
                vocabulary.meaning.toLowerCase().includes(keyword)
            );
        });
    const handleCourseChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setSelectedCourseId(e.target.value);
        setSelectedModuleId("");
        setSelectedLessonId("");
        setSearch("");
    };
    const handleModuleChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setSelectedModuleId(e.target.value);
        setSelectedLessonId("");
        setSearch("");
    };
    const handleLessonChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setSelectedLessonId(e.target.value);
        setSearch("");
    };
    const handleOpenCreate = () => {
        if (!selectedLessonId) {
            alert("Please select a lesson.");
            return;
        }
        setEditingVocabulary(null);
        setFormData({
            lessonId: selectedLessonId,
            word: "",
            pronunciation: "",
            meaning: "",
            example: "",
            audioUrl: "",
            imageId: null,
            difficulty: 1
        });
        setShowModal(true);
    };
    const handleOpenEdit = (vocabulary: Vocabulary) => {
        setEditingVocabulary(vocabulary);
        setFormData({
            lessonId: vocabulary.lessonId,
            word: vocabulary.word,
            pronunciation: vocabulary.pronunciation || "",
            meaning: vocabulary.meaning,
            example: vocabulary.example || "",
            audioUrl: vocabulary.audioUrl || "",
            imageId: vocabulary.imageId || null,
            difficulty: vocabulary.difficulty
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
        const { name, value } = e.target;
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
        if (!formData.lessonId) {
            alert("Please select a lesson.");
            return;
        }
        if (!formData.word.trim()) {
            alert("Please enter the vocabulary word.");
            return;
        }
        if (!formData.meaning.trim()) {
            alert("Please enter the meaning.");
            return;
        }
        if (
            formData.difficulty === undefined ||
            formData.difficulty < 1 ||
            formData.difficulty > 5
        ) {
            alert("Difficulty must be between 1 and 5.");
            return;
        }
        try {
            if (editingVocabulary) {
                await updateVocabulary(
                    editingVocabulary.id,
                    formData
                );
                alert("Update Vocabulary successfully");
            } else {
                await createVocabulary(formData);
                alert("Vocabulary created successfully!");
            }
            setShowModal(false);
            setEditingVocabulary(null);
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to save vocabulary"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const handleDelete = async (
        vocabulary: Vocabulary
    ) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${vocabulary.word}"?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteVocabulary(vocabulary.id);
            alert("Delete Vocabulary successfully");
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to delete vocabulary"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    if (loading) {
        return (
            <div className="student-page">
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading vocabularies...</p>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="student-page">
                <div className="student-error">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <p>{error}</p>
                    <button
                        className="btn btn-primary"
                        onClick={fetchData}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }
    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Manage Vocabulary</h1>
                    <p>Manage vocabulary for your English lessons</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                    disabled={!selectedLessonId}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Vocabulary
                </button>
            </div>
            <div className="card mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-3">
                            <label className="form-label">
                                Select Course
                            </label>
                            <select
                                className="form-select"
                                value={selectedCourseId}
                                onChange={handleCourseChange}
                            >
                                <option value="">
                                    Select course
                                </option>
                                {courses.map((course) => (
                                    <option
                                        key={course.id}
                                        value={course.id}
                                    >
                                        {course.code} - {course.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">
                                Select Module
                            </label>
                            <select
                                className="form-select"
                                value={selectedModuleId}
                                onChange={handleModuleChange}
                                disabled={!selectedCourseId}
                            >
                                <option value="">
                                    Select module
                                </option>
                                {courseModules.map((module) => (
                                    <option
                                        key={module.id}
                                        value={module.id}
                                    >
                                        Module {module.orderIndex} -{" "}
                                        {module.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">
                                Select Lesson
                            </label>
                            <select
                                className="form-select"
                                value={selectedLessonId}
                                onChange={handleLessonChange}
                                disabled={!selectedModuleId}
                            >
                                <option value="">
                                    Select lesson
                                </option>
                                {moduleLessons.map((lesson) => (
                                    <option
                                        key={lesson.id}
                                        value={lesson.id}
                                    >
                                        Lesson {lesson.orderIndex} -{" "}
                                        {lesson.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">
                                Search Vocabulary
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search word..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    disabled={!selectedLessonId}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {!selectedLessonId ? (
                <div className="student-empty-state">
                    <i className="bi bi-book"></i>
                    <h3>Select a Lesson</h3>
                    <p>
                        Please select a course, module and lesson to view
                        vocabulary.
                    </p>
                </div>
            ) : lessonVocabularies.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-spellcheck"></i>
                    <h3>No Vocabulary Found</h3>
                    <p>
                        {search
                            ? "No vocabulary matches your search."
                            : "This lesson does not have any vocabulary yet."}
                    </p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {lessonVocabularies.map((vocabulary) => (
                        <div
                            className="student-course-card"
                            key={vocabulary.id}
                        >
                            <div className="student-course-thumbnail">
                                <div className="student-course-thumbnail-placeholder">
                                    <i className="bi bi-translate"></i>
                                </div>
                                <div className="student-course-level">
                                    Difficulty {vocabulary.difficulty}
                                </div>
                            </div>
                            <div className="student-course-body">
                                <div className="student-course-title-row">
                                    <h3>{vocabulary.word}</h3>
                                </div>
                                {vocabulary.pronunciation && (
                                    <p className="student-course-code">
                                        /{vocabulary.pronunciation}/
                                    </p>
                                )}
                                <p className="student-course-description">
                                    <strong>Meaning:</strong>{" "}
                                    {vocabulary.meaning}
                                </p>
                                {vocabulary.example && (
                                    <p className="student-course-description">
                                        <strong>Example:</strong>{" "}
                                        {vocabulary.example}
                                    </p>
                                )}
                                <div className="student-course-actions">
                                    <button
                                        className="btn btn-outline-primary"
                                        onClick={() =>
                                            handleOpenEdit(vocabulary)
                                        }
                                    >
                                        <i className="bi bi-pencil me-1"></i>
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(vocabulary)
                                        }
                                    >
                                        <i className="bi bi-trash me-1"></i>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingVocabulary
                                        ? "Edit Vocabulary"
                                        : "Add Vocabulary"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                ></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Lesson
                                            </label>
                                            <select
                                                className="form-select"
                                                name="lessonId"
                                                value={formData.lessonId}
                                                onChange={handleChange}
                                                disabled={!!editingVocabulary}
                                            >
                                                <option value="">
                                                    Select lesson
                                                </option>
                                                {moduleLessons.map((lesson) => (
                                                    <option
                                                        key={lesson.id}
                                                        value={lesson.id}
                                                    >
                                                        Lesson{" "}
                                                        {lesson.orderIndex} -{" "}
                                                        {lesson.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-8 mb-3">
                                            <label className="form-label">
                                                Word
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="word"
                                                value={formData.word}
                                                onChange={handleChange}
                                                placeholder="Enter vocabulary word"
                                            />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">
                                                Difficulty
                                            </label>
                                            <select
                                                className="form-select"
                                                name="difficulty"
                                                value={formData.difficulty}
                                                onChange={handleChange}
                                            >
                                                <option value={1}>
                                                    1 - Easy
                                                </option>
                                                <option value={2}>
                                                    2
                                                </option>
                                                <option value={3}>
                                                    3 - Medium
                                                </option>
                                                <option value={4}>
                                                    4
                                                </option>
                                                <option value={5}>
                                                    5 - Hard
                                                </option>
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Pronunciation
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="pronunciation"
                                                value={
                                                    formData.pronunciation || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Example: /ˈhæp.i/"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Meaning
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="meaning"
                                                value={formData.meaning}
                                                onChange={handleChange}
                                                placeholder="Enter meaning"
                                            />
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Example
                                            </label>
                                            <textarea
                                                className="form-control"
                                                name="example"
                                                value={
                                                    formData.example || ""
                                                }
                                                onChange={handleChange}
                                                rows={3}
                                                placeholder="Enter example sentence"
                                            ></textarea>
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Audio URL
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="audioUrl"
                                                value={
                                                    formData.audioUrl || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter audio URL"
                                            />
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Image ID
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="imageId"
                                                value={
                                                    formData.imageId || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter media image ID"
                                            />
                                        </div>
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
                                        <i className="bi bi-check-lg me-1"></i>
                                        {editingVocabulary
                                            ? "Save Changes"
                                            : "Create Vocabulary"}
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
export default LecturerVocabularyPage;