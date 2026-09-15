import { useEffect, useState } from "react";
import { type Answer, type CreateAnswerData, getAnswers, createAnswer, updateAnswer, deleteAnswer } from "../../api/answer.api";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, type Lesson } from "../../api/lesson.api";
import { getQuizzes, type Quiz } from "../../api/quiz.api";
import { getQuestions, type Question } from "../../api/question.api";

const LecturerAnswerPage = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [selectedLessonId, setSelectedLessonId] = useState("");
    const [selectedQuizId, setSelectedQuizId] = useState("");
    const [selectedQuestionId, setSelectedQuestionId] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingAnswer, setEditingAnswer] = useState<Answer | null>(null);
    const [formData, setFormData] = useState<CreateAnswerData>({
        questionId: "",
        content: "",
        isCorrect: false,
        orderIndex: 1
    });
    useEffect(() => {
        loadCourses();
    }, []);
    useEffect(() => {
        if (!selectedCourseId) {
            setModules([]);
            setSelectedModuleId("");
            return;
        }
        loadModules();
    }, [selectedCourseId]);
    useEffect(() => {
        if (!selectedModuleId) {
            setLessons([]);
            setSelectedLessonId("");
            return;
        }
        loadLessons();
    }, [selectedModuleId]);
    useEffect(() => {
        if (!selectedLessonId) {
            setQuizzes([]);
            setSelectedQuizId("");
            return;
        }
        loadQuizzes();
    }, [selectedLessonId]);
    useEffect(() => {
        if (!selectedQuizId) {
            setQuestions([]);
            setSelectedQuestionId("");
            return;
        }
        loadQuestions();
    }, [selectedQuizId]);
    useEffect(() => {
        if (!selectedQuestionId) {
            setAnswers([]);
            return;
        }
        loadAnswers();
    }, [selectedQuestionId]);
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
                    (module: Module) =>
                        module.courseId === selectedCourseId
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
                    (lesson: Lesson) =>
                        lesson.moduleId === selectedModuleId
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
                    (quiz: Quiz) =>
                        quiz.lessonId === selectedLessonId
                )
            );
        } catch (error) {
            console.error(error);
        }
    };
    const loadQuestions = async () => {
        try {
            const response = await getQuestions();
            setQuestions(
                response.data.filter(
                    (question: Question) =>
                        question.quizId === selectedQuizId
                )
            );
        } catch (error) {
            console.error(error);
        }
    };
    const loadAnswers = async () => {
        setLoading(true);
        try {
            const response = await getAnswers();
            setAnswers(
                response.data.filter(
                    (answer: Answer) =>
                        answer.questionId === selectedQuestionId
                )
            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    const resetForm = () => {
        setFormData({
            questionId: selectedQuestionId,
            content: "",
            isCorrect: false,
            orderIndex: answers.length + 1
        });
        setEditingAnswer(null);
    };
    const handleAdd = () => {
        resetForm();
        setShowModal(true);
    };
    const handleEdit = (answer: Answer) => {
        setEditingAnswer(answer);
        setFormData({
            questionId: answer.questionId,
            content: answer.content,
            isCorrect: answer.isCorrect,
            orderIndex: answer.orderIndex
        });
        setShowModal(true);
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.content.trim()) {
            alert("Please enter answer content.");
            return;
        }
        try {
            if (editingAnswer) {
                await updateAnswer(editingAnswer.id, {
                    content: formData.content,
                    isCorrect: formData.isCorrect,
                    orderIndex: formData.orderIndex
                });
            } else {
                await createAnswer(formData);
            }
            setShowModal(false);
            resetForm();
            await loadAnswers();
        } catch (error: any) {
            console.error(error);
            alert(
                error?.response?.data?.message ||
                "Failed to save answer."
            );
        }
    };
    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this answer?")) {
            return;
        }
        try {
            await deleteAnswer(id);
            await loadAnswers();
        } catch (error: any) {
            console.error(error);
            alert(
                error?.response?.data?.message ||
                "Failed to delete answer."
            );
        }
    };
    const filteredAnswers = answers.filter((answer) =>
        answer.content
            .toLowerCase()
            .includes(search.toLowerCase())
    );
    const selectedQuestion = questions.find(
        (question) => question.id === selectedQuestionId
    );
    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Answer Management</h1>
                    <p>Manage answers for quiz questions</p>
                </div>
            </div>
            <div className="student-course-grid">
                <div className="student-card">
                    <label>Course</label>
                    <select
                        value={selectedCourseId}
                        onChange={(e) => {
                            setSelectedCourseId(e.target.value);
                            setSelectedModuleId("");
                            setSelectedLessonId("");
                            setSelectedQuizId("");
                            setSelectedQuestionId("");
                        }}
                    >
                        <option value="">Select course</option>
                        {courses.map((course) => (
                            <option key={course.id} value={course.id}>
                                {course.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="student-card">
                    <label>Module</label>
                    <select
                        value={selectedModuleId}
                        disabled={!selectedCourseId}
                        onChange={(e) => {
                            setSelectedModuleId(e.target.value);
                            setSelectedLessonId("");
                            setSelectedQuizId("");
                            setSelectedQuestionId("");
                        }}
                    >
                        <option value="">Select module</option>
                        {modules.map((module) => (
                            <option key={module.id} value={module.id}>
                                {module.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="student-card">
                    <label>Lesson</label>
                    <select
                        value={selectedLessonId}
                        disabled={!selectedModuleId}
                        onChange={(e) => {
                            setSelectedLessonId(e.target.value);
                            setSelectedQuizId("");
                            setSelectedQuestionId("");
                        }}
                    >
                        <option value="">Select lesson</option>
                        {lessons.map((lesson) => (
                            <option key={lesson.id} value={lesson.id}>
                                {lesson.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="student-card">
                    <label>Quiz</label>
                    <select
                        value={selectedQuizId}
                        disabled={!selectedLessonId}
                        onChange={(e) => {
                            setSelectedQuizId(e.target.value);
                            setSelectedQuestionId("");
                        }}
                    >
                        <option value="">Select quiz</option>
                        {quizzes.map((quiz) => (
                            <option key={quiz.id} value={quiz.id}>
                                {quiz.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="student-card">
                    <label>Question</label>
                    <select
                        value={selectedQuestionId}
                        disabled={!selectedQuizId}
                        onChange={(e) =>
                            setSelectedQuestionId(e.target.value)
                        }
                    >
                        <option value="">Select question</option>
                        {questions.map((question) => (
                            <option
                                key={question.id}
                                value={question.id}
                            >
                                {question.content}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            {selectedQuestionId && (
                <>
                    <div className="student-page-toolbar">
                        <input
                            type="text"
                            placeholder="Search answers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button
                            className="student-primary-btn"
                            onClick={handleAdd}
                        >
                            + Add Answer
                        </button>
                    </div>
                    <div className="student-card">
                        <h3>
                            Question:{" "}
                            {selectedQuestion?.content || "Unknown"}
                        </h3>
                    </div>
                    {loading ? (
                        <p>Loading...</p>
                    ) : filteredAnswers.length === 0 ? (
                        <div className="student-card">
                            <p>No answers found.</p>
                        </div>
                    ) : (
                        <div className="student-course-grid">
                            {filteredAnswers.map((answer) => (
                                <div
                                    className="student-card"
                                    key={answer.id}
                                >
                                    <div>
                                        <strong>
                                            {answer.orderIndex}.{" "}
                                            {answer.content}
                                        </strong>
                                    </div>
                                    <p>
                                        Status:{" "}
                                        {answer.isCorrect
                                            ? "Correct"
                                            : "Incorrect"}
                                    </p>
                                    <div>
                                        <button
                                            className="student-secondary-btn"
                                            onClick={() =>
                                                handleEdit(answer)
                                            }
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="student-danger-btn"
                                            onClick={() =>
                                                handleDelete(answer.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
            {showModal && (
                <div className="student-modal-overlay">
                    <div className="student-modal">
                        <h2>
                            {editingAnswer
                                ? "Edit Answer"
                                : "Add Answer"}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="student-form-group">
                                <label>Answer Content</label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            content: e.target.value
                                        })
                                    }
                                    rows={4}
                                    required
                                />
                            </div>
                            <div className="student-form-group">
                                <label>Order Index</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={formData.orderIndex}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            orderIndex: Number(
                                                e.target.value
                                            )
                                        })
                                    }
                                />
                            </div>
                            <div className="student-form-group">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={formData.isCorrect}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                isCorrect:
                                                    e.target.checked
                                            })
                                        }
                                    />
                                    {" "}Correct Answer
                                </label>
                            </div>
                            <div className="student-modal-actions">
                                <button
                                    type="button"
                                    className="student-secondary-btn"
                                    onClick={() => {
                                        setShowModal(false);
                                        resetForm();
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="student-primary-btn"
                                >
                                    {editingAnswer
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

export default LecturerAnswerPage;