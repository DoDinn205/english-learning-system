import { useOutletContext } from "react-router-dom";
import type { StudentLearningCourse } from "../../api/studentLearning.api";

interface LearningOutletContext {
    course: StudentLearningCourse;
}
function StudentLearningWelcomePage() {
    const { course } =
        useOutletContext<LearningOutletContext>();
    return (
        <div className="learning-welcome">
            <div className="learning-welcome-icon">
                <i className="bi bi-mortarboard-fill"></i>
            </div>
            <span className="learning-welcome-label">
                {course.level.code} • {course.code}
            </span>
            <h1>
                {course.title}
            </h1>
            <p>
                {course.description ||
                    "Select a lesson from the learning roadmap to start your journey."}
            </p>
            <div className="learning-welcome-hint">
                <i className="bi bi-arrow-left-circle"></i>
                <span>
                    Choose a lesson or quiz from the sidebar to begin learning.
                </span>
            </div>
        </div>
    );
}

export default StudentLearningWelcomePage;