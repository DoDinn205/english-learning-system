import { useEffect, useState } from "react";
import { getEnrollments, createEnrollment, deleteEnrollment, type Enrollment } from "../../api/enrollment.api";
import { getUsers, type User } from "../../api/user.api";
import { getCourses, type Course } from "../../api/course.api";

function EnrollmentPage() {
    const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [userId, setUserId] = useState("");
    const [courseId, setCourseId] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");
            const [
                enrollmentsResponse,
                usersResponse,
                coursesResponse
            ] = await Promise.all([
                getEnrollments(),
                getUsers(),
                getCourses()
            ]);
            setEnrollments(enrollmentsResponse.data);
            setUsers(usersResponse.data);
            setCourses(coursesResponse.data);
        } catch (error: any) {
            setError(
                error.response?.data?.message ||
                "Failed to load enrollments"
            );
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateEnrollment = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            setFormError("");
            const response = await createEnrollment({
                userId,
                courseId
            });
            setEnrollments([
                response.data,
                ...enrollments
            ]);
            setUserId("");
            setCourseId("");
            setShowModal(false);
        } catch (error: any) {
            setFormError(
                error.response?.data?.message ||
                "Failed to create enrollment"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteEnrollment = async (
        enrollment: Enrollment
    ) => {
        const confirmed = window.confirm(
            `Are you sure you want to remove ${enrollment.user.fullName} from ${enrollment.course.title}?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteEnrollment(enrollment.id);
            setEnrollments(
                enrollments.filter(
                    (item) =>
                        item.id !== enrollment.id
                )
            );
        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Failed to delete enrollment"
            );
        }
    };
    if (loading) {
        return (
            <div className="text-center mt-5">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h2 mb-1">
                        Enrollment Management
                    </h1>
                    <p className="text-muted mb-0">
                        Manage user course enrollments
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => {
                        setFormError("");
                        setShowModal(true);
                    }}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Enrollment
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>User</th>
                                    <th>Email</th>
                                    <th>Course</th>
                                    <th>Course Code</th>
                                    <th>Enrolled At</th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {enrollments.length > 0 ? (
                                    enrollments.map(
                                        (
                                            enrollment,
                                            index
                                        ) => (
                                            <tr
                                                key={
                                                    enrollment.id
                                                }
                                            >
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td className="fw-semibold">
                                                    {
                                                        enrollment
                                                            .user
                                                            .fullName
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        enrollment
                                                            .user
                                                            .email
                                                    }
                                                </td>
                                                <td>
                                                    {
                                                        enrollment
                                                            .course
                                                            .title
                                                    }
                                                </td>
                                                <td>
                                                    <span className="badge text-bg-primary">
                                                        {
                                                            enrollment
                                                                .course
                                                                .code
                                                        }
                                                    </span>
                                                </td>
                                                <td>
                                                    {new Date(
                                                        enrollment.enrolledAt
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="text-end">
                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            handleDeleteEnrollment(
                                                                enrollment
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="text-center text-muted py-4"
                                        >
                                            No enrollments found
                                        </td>
                                    </tr>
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
                            <form
                                onSubmit={
                                    handleCreateEnrollment
                                }
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Add Enrollment
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => {
                                            setShowModal(false);
                                        }}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {formError && (
                                        <div className="alert alert-danger">
                                            {formError}
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            User
                                        </label>
                                        <select
                                            className="form-select"
                                            value={userId}
                                            onChange={(e) =>
                                                setUserId(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >
                                            <option value="">
                                                Select user
                                            </option>
                                            {users.map(
                                                (user) => (
                                                    <option
                                                        key={
                                                            user.id
                                                        }
                                                        value={
                                                            user.id
                                                        }
                                                    >
                                                        {
                                                            user.fullName
                                                        }
                                                        {" - "}
                                                        {
                                                            user.email
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Course
                                        </label>
                                        <select
                                            className="form-select"
                                            value={courseId}
                                            onChange={(e) =>
                                                setCourseId(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >
                                            <option value="">
                                                Select course
                                            </option>
                                            {courses.map(
                                                (course) => (
                                                    <option
                                                        key={
                                                            course.id
                                                        }
                                                        value={
                                                            course.id
                                                        }
                                                    >
                                                        {
                                                            course.code
                                                        }
                                                        {" - "}
                                                        {
                                                            course.title
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            setShowModal(false);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={
                                            submitting
                                        }
                                    >
                                        {submitting
                                            ? "Creating..."
                                            : "Create Enrollment"}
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

export default EnrollmentPage;