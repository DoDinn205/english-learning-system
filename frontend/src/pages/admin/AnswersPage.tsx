import { useEffect, useState } from "react";
import { createAnswer, deleteAnswer, getAnswers, updateAnswer, type Answer, type CreateAnswerData, type UpdateAnswerData } from "../../api/answer.api";
import { getQuestions, type Question } from "../../api/question.api";

const AnswersPage = () => {
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingAnswer, setEditingAnswer] = useState<Answer | null>(null);
    const [formData, setFormData] = useState<CreateAnswerData>({
        questionId: "",
        content: "",
        isCorrect: false,
        orderIndex: 0
    });
    const loadData = async () => {
        try {
            const [answerResponse, questionResponse] = await Promise.all([
                getAnswers(),
                getQuestions()
            ]);
            setAnswers(answerResponse.data);
            setQuestions(questionResponse.data);
        } catch (error) {
            console.error(error);
        }
    };
    useEffect(() => {
        loadData();
    }, []);
    const handleOpenAdd = () => {
        setEditingAnswer(null);
        setFormData({
            questionId: "",
            content: "",
            isCorrect: false,
            orderIndex: 0
        });
        setShowModal(true);
    };
    const handleOpenEdit = (answer: Answer) => {
        setEditingAnswer(answer);
        setFormData({
            questionId: answer.questionId,
            content: answer.content,
            isCorrect: answer.isCorrect,
            orderIndex: answer.orderIndex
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
        const { name, value } = e.target;
        if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
            setFormData({
                ...formData,
                [name]: e.target.checked
            });
            return;
        }
        setFormData({
            ...formData,
            [name]: name === "orderIndex"
                ? Number(value)
                : value
        });
    };
    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingAnswer) {
                const data: UpdateAnswerData = {
                    content: formData.content,
                    isCorrect: formData.isCorrect,
                    orderIndex: formData.orderIndex
                };
                await updateAnswer(
                    editingAnswer.id,
                    data
                );
            } else {
                await createAnswer(formData);
            }
            setShowModal(false);
            loadData();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    };
    const handleDelete = async (id: string) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this answer?"
        );
        if (!confirmDelete) {
            return;
        }
        try {
            await deleteAnswer(id);
            loadData();
        } catch (error) {
            console.error(error);
            alert("Cannot delete answer");
        }
    };
    const filteredAnswers = answers.filter(
        (answer) =>
            answer.content
                .toLowerCase()
                .includes(search.toLowerCase())
    );
    const getQuestionContent = (questionId: string) => {
        const question = questions.find(
            (item) => item.id === questionId
        );
        return question
            ? question.content
            : "Unknown";
    };
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Answer Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage answers for question
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenAdd}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Answer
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
                                    placeholder="Search answer..."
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
                                    <th>Question</th>
                                    <th>Content</th>
                                    <th>Correct</th>
                                    <th>Order Index</th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAnswers.map(
                                    (answer) => (
                                        <tr key={answer.id}>
                                            <td>
                                                {getQuestionContent(
                                                    answer.questionId
                                                )}
                                            </td>
                                            <td>
                                                {answer.content}
                                            </td>
                                            <td>
                                                {answer.isCorrect
                                                    ? "Yes"
                                                    : "No"}
                                            </td>
                                            <td>
                                                <span className="badge text-bg-primary">
                                                    {answer.orderIndex}
                                                </span>
                                            </td>
                                            <td className="text-end">
                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() =>
                                                        handleOpenEdit(answer)
                                                    }
                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        handleDelete(answer.id)
                                                    }
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingAnswer
                                        ? "Edit Answer"
                                        : "Add Answer"}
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
                                    {!editingAnswer && (
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Question
                                            </label>
                                            <select
                                                name="questionId"
                                                className="form-select"
                                                value={formData.questionId}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">
                                                    Select Question
                                                </option>
                                                {questions.map(
                                                    (question) => (
                                                        <option
                                                            key={question.id}
                                                            value={question.id}
                                                        >
                                                            {question.content}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Content
                                        </label>
                                        <textarea
                                            name="content"
                                            className="form-control"
                                            value={formData.content}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Order Index
                                        </label>
                                        <input
                                            type="number"
                                            name="orderIndex"
                                            className="form-control"
                                            value={formData.orderIndex}
                                            onChange={handleChange}
                                            min="0"
                                            required
                                        />
                                    </div>
                                    <div className="form-check">
                                        <input
                                            type="checkbox"
                                            name="isCorrect"
                                            className="form-check-input"
                                            checked={formData.isCorrect}
                                            onChange={handleChange}
                                            id="isCorrect"
                                        />
                                        <label
                                            className="form-check-label"
                                            htmlFor="isCorrect"
                                        >
                                            Correct Answer
                                        </label>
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
                                        {editingAnswer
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
export default AnswersPage;