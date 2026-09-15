import { useEffect, useMemo, useState } from "react";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { getQuizzes, type Quiz } from "../../api/quiz.api";
import { createQuestion, deleteQuestion, getQuestions, updateQuestion, type Question, type CreateQuestionData, type QuestionType } from "../../api/question.api";

const LecturerQuestionPage = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [selectedLessonId, setSelectedLessonId] = useState("");
    const [selectedQuizId, setSelectedQuizId] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
    const [formData, setFormData] = useState<CreateQuestionData>({
        quizId: "",
        content: "",
        questionType: "SINGLE_CHOICE",
        explanation: "",
        orderIndex: 0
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
            setQuizzes([]);
            setQuestions([]);
            setSelectedModuleId("");
            setSelectedLessonId("");
            setSelectedQuizId("");
        }
    }, [selectedCourseId]);

    useEffect(() => {
        if (selectedModuleId) {
            loadLessons();
        } else {
            setLessons([]);
            setQuizzes([]);
            setQuestions([]);
            setSelectedLessonId("");
            setSelectedQuizId("");
        }
    }, [selectedModuleId]);

    useEffect(() => {
        if (selectedLessonId) {
            loadQuizzes();
        } else {
            setQuizzes([]);
            setQuestions([]);
            setSelectedQuizId("");
        }
    }, [selectedLessonId]);

    useEffect(() => {
        if (selectedQuizId) {
            loadQuestions();
        } else {
            setQuestions([]);
        }
    }, [selectedQuizId]);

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
            const response = await getQuizzes();
            setQuizzes(
                response.data.filter(
                    (quiz: Quiz) => quiz.lessonId === selectedLessonId
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    const loadQuestions = async () => {
        try {
            setLoading(true);
            const response = await getQuestions();
            setQuestions(
                response.data.filter(
                    (question: Question) => question.quizId === selectedQuizId
                )
            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredQuestions = useMemo(() => {
        const keyword = search.toLowerCase().trim();
        if (!keyword) return questions;
        return questions.filter(
            question =>
                question.content.toLowerCase().includes(keyword) ||
                (question.explanation || "").toLowerCase().includes(keyword)
        );
    }, [questions, search]);

    const handleOpenCreate = () => {
        setEditingQuestion(null);
        setFormData({
            quizId: selectedQuizId,
            content: "",
            questionType: "SINGLE_CHOICE",
            explanation: "",
            orderIndex: questions.length + 1
        });
        setShowModal(true);
    };

    const handleOpenEdit = (question: Question) => {
        setEditingQuestion(question);
        setFormData({
            quizId: question.quizId,
            content: question.content,
            questionType: question.questionType,
            explanation: question.explanation || "",
            orderIndex: question.orderIndex
        });
        setShowModal(true);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        let newValue: string | number = value;
        if (name === "orderIndex") {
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
            if (editingQuestion) {
                await updateQuestion(editingQuestion.id, formData);
                alert("Update Question successfully");
            } else {
                await createQuestion(formData);
                alert("Create Question successfully");
            }
            setShowModal(false);
            loadQuestions();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this Question?")) {
            return;
        }
        try {
            await deleteQuestion(id);
            alert("Delete Question successfully");
            loadQuestions();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Question"
            );
        }
    };

    const getQuestionType = (questionType: QuestionType) => {
        if (questionType === "SINGLE_CHOICE") {
            return "Single Choice";
        }
        return "Multiple Choice";
    };

    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Manage Question</h1>
                    <p>Manage questions for each quiz</p>
                </div>
                <button
                    className="student-primary-btn"
                    onClick={handleOpenCreate}
                    disabled={!selectedQuizId}
                >
                    + Add Question
                </button>
            </div>

            <div className="student-filter-bar">
                <select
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

                <select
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

                <select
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

                <select
                    value={selectedQuizId}
                    onChange={e => {
                        setSelectedQuizId(e.target.value);
                        setSearch("");
                    }}
                    disabled={!selectedLessonId}
                >
                    <option value="">-- Select Quiz --</option>
                    {quizzes.map(quiz => (
                        <option key={quiz.id} value={quiz.id}>
                            {quiz.title}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="Search question..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    disabled={!selectedQuizId}
                />
            </div>

            {!selectedQuizId ? (
                <div className="student-empty-state">
                    <p>Select Course → Module → Lesson → Quiz to manage Question.</p>
                </div>
            ) : loading ? (
                <div className="student-empty-state">
                    <p>Loading...</p>
                </div>
            ) : filteredQuestions.length === 0 ? (
                <div className="student-empty-state">
                    <p>No questions found.</p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredQuestions.map(question => (
                        <div
                            className="student-course-card"
                            key={question.id}
                        >
                            <div className="student-course-card-content">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <h3>
                                        Question {question.orderIndex}
                                    </h3>
                                    <span className="badge bg-primary">
                                        {getQuestionType(
                                            question.questionType
                                        )}
                                    </span>
                                </div>

                                <p>{question.content}</p>

                                {question.explanation && (
                                    <p>
                                        <strong>Explanation:</strong>{" "}
                                        {question.explanation}
                                    </p>
                                )}

                                <div className="student-course-card-actions">
                                    <button
                                        className="student-secondary-btn"
                                        onClick={() =>
                                            handleOpenEdit(question)
                                        }
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="student-danger-btn"
                                        onClick={() =>
                                            handleDelete(question.id)
                                        }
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
                            <h2>
                                {editingQuestion
                                    ? "Edit Question"
                                    : "Add Question"}
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="student-form-group">
                                <label>Quiz</label>
                                <select
                                    name="quizId"
                                    value={formData.quizId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select Quiz
                                    </option>
                                    {quizzes.map(quiz => (
                                        <option
                                            key={quiz.id}
                                            value={quiz.id}
                                        >
                                            {quiz.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="student-form-group">
                                <label>Content</label>
                                <textarea
                                    name="content"
                                    value={formData.content}
                                    onChange={handleChange}
                                    rows={4}
                                    required
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Question Type</label>
                                <select
                                    name="questionType"
                                    value={formData.questionType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="SINGLE_CHOICE">
                                        Single Choice
                                    </option>
                                    <option value="MULTIPLE_CHOICE">
                                        Multiple Choice
                                    </option>
                                </select>
                            </div>

                            <div className="student-form-group">
                                <label>Explanation</label>
                                <textarea
                                    name="explanation"
                                    value={formData.explanation || ""}
                                    onChange={handleChange}
                                    rows={3}
                                />
                            </div>

                            <div className="student-form-group">
                                <label>Order Index</label>
                                <input
                                    type="number"
                                    name="orderIndex"
                                    min="1"
                                    value={formData.orderIndex}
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
                                    className="student-primary-btn"
                                >
                                    {editingQuestion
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

export default LecturerQuestionPage;