import { useEffect, useState } from "react";
import { createQuestion, deleteQuestion, getQuestions, updateQuestion, type Question, type CreateQuestionData, type QuestionType } from "../../api/question.api";
import { getQuizzes, type Quiz } from "../../api/quiz.api";

function QuestionsPage() {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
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

    const fetchData = async () => {
        try {
            setLoading(true);
            const [questionsResponse, quizzesResponse] = await Promise.all([
                getQuestions(),
                getQuizzes()
            ]);
            setQuestions(questionsResponse.data);
            setQuizzes(quizzesResponse.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load questions");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenCreate = () => {
        setEditingQuestion(null);
        setFormData({
            quizId: quizzes.length > 0 ? quizzes[0].id : "",
            content: "",
            questionType: "SINGLE_CHOICE",
            explanation: "",
            orderIndex: 0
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
        if (name === "orderIndex") {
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
            if (editingQuestion) {
                await updateQuestion(
                    editingQuestion.id,
                    formData
                );
                alert("Update Question successfully");
            } else {
                await createQuestion(
                    formData
                );
                alert("Create Question successfully");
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
            "Are you sure you want to delete this Question?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteQuestion(id);
            alert("Delete Question successfully");
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Question"
            );
        }
    };

    const getQuizTitle = (
        quizId: string
    ) => {
        const quiz = quizzes.find(
            (item) => item.id === quizId
        );
        return quiz?.title || "-";
    };

    const getQuestionType = (
        questionType: QuestionType
    ) => {
        if (questionType === "SINGLE_CHOICE") {
            return "Single Choice";
        }
        return "Multiple Choice";
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Question Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage quiz questions
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Question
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
                                        <th>Content</th>
                                        <th>Quiz</th>
                                        <th>Question Type</th>
                                        <th>Explanation</th>
                                        <th>Order Index</th>
                                        <th className="text-end">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {questions.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="text-center text-muted py-4"
                                            >
                                                No questions found
                                            </td>
                                        </tr>
                                    ) : (
                                        questions.map(
                                            (question) => (
                                                <tr key={question.id}>
                                                    <td>
                                                        {question.content}
                                                    </td>
                                                    <td>
                                                        {getQuizTitle(
                                                            question.quizId
                                                        )}
                                                    </td>
                                                    <td>
                                                        {getQuestionType(
                                                            question.questionType
                                                        )}
                                                    </td>
                                                    <td>
                                                        {question.explanation || "-"}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {question.orderIndex}
                                                        </span>
                                                    </td>
                                                    <td className="text-end">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() =>
                                                                handleOpenEdit(
                                                                    question
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    question.id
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
                                        {editingQuestion
                                            ? "Edit Question"
                                            : "Add Question"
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
                                            Quiz
                                        </label>
                                        <select
                                            name="quizId"
                                            className="form-select"
                                            value={formData.quizId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Select quiz
                                            </option>
                                            {quizzes.map(
                                                (quiz) => (
                                                    <option
                                                        key={quiz.id}
                                                        value={quiz.id}
                                                    >
                                                        {quiz.title}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Content
                                        </label>
                                        <textarea
                                            name="content"
                                            className="form-control"
                                            rows={3}
                                            value={formData.content}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Question Type
                                        </label>
                                        <select
                                            name="questionType"
                                            className="form-select"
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
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Explanation
                                        </label>
                                        <textarea
                                            name="explanation"
                                            className="form-control"
                                            rows={3}
                                            value={formData.explanation || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Order Index
                                        </label>
                                        <input
                                            type="number"
                                            name="orderIndex"
                                            className="form-control"
                                            min="0"
                                            value={formData.orderIndex}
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
                                        {editingQuestion
                                            ? "Update Question"
                                            : "Create Question"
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

export default QuestionsPage;