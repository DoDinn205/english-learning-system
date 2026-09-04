import prisma from "../config/Prisma";

class StudentCourseRepository {
    public async findCoursesByStudentId(userId: string) {
        return prisma.enrollment.findMany({
            where: {
                userId,
                course: {
                    isPublished: true
                }
            },
            orderBy: {
                enrolledAt: "desc"
            },
            include: {
                course: {
                    include: {
                        level: true,
                        thumbnail: true,
                        modules: {
                            where: {
                                isPublished: true
                            },
                            orderBy: {
                                orderIndex: "asc"
                            },
                            include: {
                                lessons: {
                                    where: {
                                        isPublished: true
                                    },
                                    orderBy: {
                                        orderIndex: "asc"
                                    },
                                    include: {
                                        progresses: {
                                            where: {
                                                userId
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }
    public async findCourseByIdAndStudentId(
        courseId: string,
        userId: string
    ) {
        return prisma.enrollment.findFirst({
            where: {
                userId,
                courseId,
                course: {
                    isPublished: true
                }
            },
            include: {
                course: {
                    include: {
                        level: true,
                        thumbnail: true,
                        modules: {
                            where: {
                                isPublished: true
                            },
                            orderBy: {
                                orderIndex: "asc"
                            },
                            include: {
                                lessons: {
                                    where: {
                                        isPublished: true
                                    },
                                    orderBy: {
                                        orderIndex: "asc"
                                    },
                                    include: {
                                        progresses: {
                                            where: {
                                                userId
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }
}

export default new StudentCourseRepository();