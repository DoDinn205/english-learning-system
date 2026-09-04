import api from "./axios";

export type LearningItemStatus =
    | "NOT_STARTED"
    | "LEARNING"
    | "COMPLETED";
export interface LearningQuiz {
    id: string;
    lessonId: string;
    lessonTitle: string;
    title: string;
    description: string | null;
    type: "QUIZ";
    status: "NOT_STARTED" | "COMPLETED";
}
export interface LearningLesson {
    id: string;
    title: string;
    description: string | null;
    content: string | null;
    orderIndex: number;
    type: "LESSON";
    status: LearningItemStatus;
    quizzes?: LearningQuiz[];
}
export interface LearningModule {
    id: string;
    title: string;
    description: string | null;
    orderIndex: number;
    isPublished: boolean;
    lessons: LearningLesson[];
    quizzes: LearningQuiz[];
}
export interface StudentLearningCourse {
    id: string;
    code: string;
    title: string;
    description: string | null;
    level: {
        id: string;
        code: string;
        name: string;
    };
    modules: LearningModule[];
}
export const getCourseLearning = async (
    courseId: string
): Promise<StudentLearningCourse> => {
    const response = await api.get(
        `/student/courses/${courseId}/learning`
    );
    return response.data.data;
};