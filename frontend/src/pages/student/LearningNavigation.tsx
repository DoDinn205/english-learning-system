interface LearningNavigationItem{
    id:string;
    type:"LESSON"|"QUIZ";
    title:string;
}
interface LearningNavigationProps{
    previousItem:LearningNavigationItem|null;
    nextItem:LearningNavigationItem|null;
    onPrevious:()=>void;
    onNext:()=>void;
}
function LearningNavigation({
    previousItem,
    nextItem,
    onPrevious,
    onNext
}:LearningNavigationProps){
    return(
        <div className="learning-navigation">
            <button
                className="learning-nav-btn previous"
                onClick={onPrevious}
                disabled={!previousItem}
            >
                <i className="bi bi-arrow-left"></i>
                <div>
                    <span>Previous</span>
                    <strong>
                        {previousItem?.title||"No previous item"}
                    </strong>
                </div>
            </button>
            <button
                className="learning-nav-btn next"
                onClick={onNext}
                disabled={!nextItem}
            >
                <div>
                    <span>Next</span>
                    <strong>
                        {nextItem?.title||"No next item"}
                    </strong>
                </div>
                <i className="bi bi-arrow-right"></i>
            </button>
        </div>
    );
}

export default LearningNavigation;