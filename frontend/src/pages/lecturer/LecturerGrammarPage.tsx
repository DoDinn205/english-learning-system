import { useEffect, useMemo, useState } from "react";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { createGrammar, deleteGrammar, getGrammars, updateGrammar, type Grammar, type CreateGrammarData } from "../../api/grammar.api";

const LecturerGrammarPage = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [grammars, setGrammars] = useState<Grammar[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [selectedLessonId, setSelectedLessonId] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingGrammar, setEditingGrammar] = useState<Grammar | null>(null);
    const [formData, setFormData] = useState<CreateGrammarData>({
        lessonId: "",
        title: "",
        explanation: "",
        example: "",
        imageId: null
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
            loadGrammars();
        } else {
            setGrammars([]);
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

    const loadGrammars = async () => {
        try {
            setLoading(true);
            const response = await getGrammars();
            setGrammars(
                response.data.filter(
                    (grammar: Grammar) => grammar.lessonId === selectedLessonId
                )
            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredGrammars = useMemo(() => {
        const keyword = search.toLowerCase().trim();
        if (!keyword) return grammars;
        return grammars.filter(
            grammar =>
                grammar.title.toLowerCase().includes(keyword) ||
                grammar.explanation.toLowerCase().includes(keyword)
        );
    }, [grammars, search]);

    const handleOpenCreate = () => {
        setEditingGrammar(null);
        setFormData({
            lessonId: selectedLessonId,
            title: "",
            explanation: "",
            example: "",
            imageId: null
        });
        setShowModal(true);
    };

    const handleOpenEdit = (grammar: Grammar) => {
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
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "imageId" && value === "" ? null : value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingGrammar) {
                await updateGrammar(editingGrammar.id, formData);
                alert("Update Grammar successfully");
            } else {
                await createGrammar(formData);
                alert("Create Grammar successfully");
            }
            setShowModal(false);
            loadGrammars();
        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this Grammar?")) {
            return;
        }
        try {
            await deleteGrammar(id);
            alert("Delete Grammar successfully");
            loadGrammars();
        } catch (error: any) {
            console.error(error);
            alert(error.response?.data?.message || "Failed to delete Grammar");
        }
    };

    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Manage Grammar</h1>
                    <p>Manage grammar lessons</p>
                </div>
                <button
                    className="student-primary-btn"
                    onClick={handleOpenCreate}
                    disabled={!selectedLessonId}
                >
                    + Add Grammar
                </button>
            </div>

            <div className="student-filter-bar">
                <select
                    value={selectedCourseId}
                    onChange={e => setSelectedCourseId(e.target.value)}
                >
                    <option value="">-- Select Course --</option>
                    {courses.map(course => (
                        <option key={course.id} value={course.id}>
                            {course.title}
                        </option>
                    ))}
                </select>

                <select
                    value={selectedModuleId}
                    onChange={e => setSelectedModuleId(e.target.value)}
                    disabled={!selectedCourseId}
                >
                    <option value="">-- Select Module --</option>
                    {modules.map(module => (
                        <option key={module.id} value={module.id}>
                            {module.orderIndex}. {module.title}
                        </option>
                    ))}
                </select>

                <select
                    value={selectedLessonId}
                    onChange={e => setSelectedLessonId(e.target.value)}
                    disabled={!selectedModuleId}
                >
                    <option value="">-- Select Lesson --</option>
                    {lessons.map(lesson => (
                        <option key={lesson.id} value={lesson.id}>
                            {lesson.orderIndex}. {lesson.title}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="Search grammar..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    disabled={!selectedLessonId}
                />
            </div>

            {!selectedLessonId ? (
                <div className="student-empty-state">
                    <p>Select Course → Module → Lesson to manage Grammar.</p>
                </div>
            ) : loading ? (
                <div className="student-empty-state">
                    <p>Loading...</p>
                </div>
            ) : filteredGrammars.length === 0 ? (
                <div className="student-empty-state">
                    <p>No grammar found.</p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredGrammars.map(grammar => (
                        <div className="student-course-card" key={grammar.id}>
                            <div className="student-course-card-content">
                                <h3>{grammar.title}</h3>
                                <p>{grammar.explanation}</p>
                                {grammar.example && (
                                    <p>
                                        <strong>Example:</strong> {grammar.example}
                                    </p>
                                )}
                                <div className="student-course-card-actions">
                                    <button
                                        className="student-secondary-btn"
                                        onClick={() => handleOpenEdit(grammar)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="student-danger-btn"
                                        onClick={() => handleDelete(grammar.id)}
                                    >
                                        Delete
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
                            <h2>{editingGrammar ? "Edit Grammar" : "Add Grammar"}</h2>
                            <button onClick={() => setShowModal(false)}>×</button>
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
                                    <option value="">Select Lesson</option>
                                    {lessons.map(lesson => (
                                        <option key={lesson.id} value={lesson.id}>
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
                                <label>Explanation</label>
                                <textarea
                                    name="explanation"
                                    value={formData.explanation}
                                    onChange={handleChange}
                                    rows={5}
                                    required
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Example</label>
                                <textarea
                                    name="example"
                                    value={formData.example ?? ""}
                                    onChange={handleChange}
                                    rows={3}
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Image ID</label>
                                <input
                                    name="imageId"
                                    value={formData.imageId ?? ""}
                                    onChange={handleChange}
                                    placeholder="Optional"
                                />
                            </div>

                            <div className="student-modal-actions">
                                <button
                                    type="button"
                                    className="student-secondary-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="student-primary-btn"
                                >
                                    {editingGrammar ? "Update" : "Create"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LecturerGrammarPage;