import { useParams } from "react-router-dom";

function StudentLessonLearningPage() {
    const { lessonId } = useParams();
    return (
        <div className="learning-placeholder">
            <div className="learning-placeholder-icon">
                <i className="bi bi-play-circle-fill"></i>
            </div>
            <span>
                LESSON
            </span>
            <h1>
                Lesson Content
            </h1>
            <p>
                Lesson ID: {lessonId}
            </p>
            <p className="learning-placeholder-note">
                The detailed lesson content will be implemented next.
            </p>
        </div>
    );
}

export default StudentLessonLearningPage;