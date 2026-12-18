import prisma from "../config/Prisma";

export type OwnedEntity = | "course" | "module" | "lesson" | "vocabulary" | "grammar" | "quiz" | "question" | "answer";

class OwnershipRepository {
    public async findCourseOwnerId(
        entity: OwnedEntity,
        id: string
    ): Promise<string | null> {
        switch (entity) {
            case "course": {
                const row = await prisma.course.findUnique({
                    where: { id },
                    select: { createdBy: true }
                });
                return row?.createdBy ?? null;
            }
            case "module": {
                const row = await prisma.module.findUnique({
                    where: { id },
                    select: { course: { select: { createdBy: true } } }
                });
                return row?.course.createdBy ?? null;
            }
            case "lesson": {
                const row = await prisma.lesson.findUnique({
                    where: { id },
                    select: {
                        module: {
                            select: { course: { select: { createdBy: true } } }
                        }
                    }
                });
                return row?.module.course.createdBy ?? null;
            }
            case "vocabulary": {
                const row = await prisma.vocabulary.findUnique({
                    where: { id },
                    select: {
                        lesson: {
                            select: {
                                module: {
                                    select: { course: { select: { createdBy: true } } }
                                }
                            }
                        }
                    }
                });
                return row?.lesson.module.course.createdBy ?? null;
            }
            case "grammar": {
                const row = await prisma.grammar.findUnique({
                    where: { id },
                    select: {
                        lesson: {
                            select: {
                                module: {
                                    select: { course: { select: { createdBy: true } } }
                                }
                            }
                        }
                    }
                });
                return row?.lesson.module.course.createdBy ?? null;
            }
            case "quiz": {
                const row = await prisma.quiz.findUnique({
                    where: { id },
                    select: {
                        lesson: {
                            select: {
                                module: {
                                    select: { course: { select: { createdBy: true } } }
                                }
                            }
                        }
                    }
                });
                return row?.lesson.module.course.createdBy ?? null;
            }
            case "question": {
                const row = await prisma.question.findUnique({
                    where: { id },
                    select: {
                        quiz: {
                            select: {
                                lesson: {
                                    select: {
                                        module: {
                                            select: { course: { select: { createdBy: true } } }
                                        }
                                    }
                                }
                            }
                        }
                    }
                });
                return row?.quiz.lesson.module.course.createdBy ?? null;
            }
            case "answer": {
                const row = await prisma.answer.findUnique({
                    where: { id },
                    select: {
                        question: {
                            select: {
                                quiz: {
                                    select: {
                                        lesson: {
                                            select: {
                                                module: {
                                                    select: { course: { select: { createdBy: true } } }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                });
                return row?.question.quiz.lesson.module.course.createdBy ?? null;
            }
        }
    }
}

export default new OwnershipRepository();