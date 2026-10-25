import api from "./axios";

export interface StudentLesson {
    id: string;
    lessonId: string;
    word: string;
    pronunciation: string | null;
    meaning: string;
    example: string | null;
    audioUrl: string | null;
    imageId: string | null;
    difficulty: number;
    createdAt: string;
    updatedAt: string;
}

export interface StudentGrammar {
    id: string;
    lessonId: string;
    title: string;
    explanation: string;
    example: string | null;
    imageId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface StudentLessonQuiz {
    id: string;
    lessonId: string;
    title: string;
    description: string | null;
    passingScore: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface StudentVocabulary {
    id: string;
    lessonId: string;
    word: string;
    pronunciation: string | null;
    meaning: string;
    example: string | null;
    audioUrl: string | null;
    imageId: string | null;
    difficulty: number;
    createdAt: string;
    updatedAt: string;
}

export interface StudentLesson {
    id: string;
    moduleId: string;
    title: string;
    description: string | null;
    content: string | null;
    orderIndex: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
    vocabularies: StudentVocabulary[];
    grammars: StudentGrammar[];
    quizzes: StudentLessonQuiz[];
}

export interface UserLessonProgress {
    id: string;
    userId: string;
    lessonId: string;
    status: "NOT_STARTED" | "LEARNING" | "COMPLETED";
    startedAt?: string | null;
    completedAt?: string | null;
}

export const getStudentLesson = async (
    lessonId: string
): Promise<StudentLesson> => {
    const response = await api.get(
        `/lessons/${lessonId}/student`
    );
    return response.data.data;
};

export const startLesson = async (
    lessonId: string
): Promise<UserLessonProgress> => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/start`
    );
    return response.data.data;
};

export const completeLesson = async (
    lessonId: string
): Promise<UserLessonProgress> => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/complete`
    );
    return response.data.data;
};


export const getMyLessonProgress = async (): Promise<UserLessonProgress[]> => {
    const response = await api.get("/user-lesson-progress/my");
    return response.data.data;
};
