interface LessonContentProps{
    lesson:{
        id:string;
        title:string;
        description?:string|null;
        content?:string|null;
    };
}
function LessonContent({
    lesson
}:LessonContentProps){
    return(
        <div className="learning-content">
            <div className="learning-content-header">
                <div className="learning-content-type">
                    <i className="bi bi-book"></i>
                    <span>Lesson</span>
                </div>
                <h1>{lesson.title}</h1>
                {lesson.description&&(
                    <p className="learning-content-description">
                        {lesson.description}
                    </p>
                )}
            </div>
            <div className="learning-lesson-body">
                {lesson.content?(
                    <div className="learning-lesson-text">
                        {lesson.content}
                    </div>
                ):(
                    <div className="learning-empty-content">
                        <i className="bi bi-file-earmark-text"></i>
                        <h3>No Content Available</h3>
                        <p>This lesson does not have any content yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default LessonContent;