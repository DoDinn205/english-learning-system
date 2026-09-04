interface QuizContentProps{
    quiz:{
        id:string;
        title:string;
        description?:string|null;
    };
    onStartQuiz:()=>void;
}
function QuizContent({
    quiz,
    onStartQuiz
}:QuizContentProps){
    return(
        <div className="learning-content quiz-content">
            <div className="learning-content-header">
                <div className="learning-content-type quiz-type">
                    <i className="bi bi-patch-question"></i>
                    <span>Quiz</span>
                </div>
                <h1>{quiz.title}</h1>
                {quiz.description&&(
                    <p className="learning-content-description">
                        {quiz.description}
                    </p>
                )}
            </div>
            <div className="quiz-introduction">
                <div className="quiz-introduction-icon">
                    <i className="bi bi-patch-question-fill"></i>
                </div>
                <h2>Ready to test yourself?</h2>
                <p>
                    Complete this quiz to check your understanding
                    of the lesson.
                </p>
                <button
                    className="start-quiz-btn"
                    onClick={onStartQuiz}
                >
                    <i className="bi bi-play-fill"></i>
                    <span>Start Quiz</span>
                </button>
            </div>
        </div>
    );
}

export default QuizContent;