import { Request, Response, NextFunction } from "express";
import ApiError from "../common/ApiError";
import OwnershipRepository, { OwnedEntity } from "../repositories/OwnershipRepository";

const PARENT: Record<OwnedEntity, { entity: OwnedEntity; field: string } | null> = {
    course: null,
    module: { entity: "course", field: "courseId" },
    lesson: { entity: "module", field: "moduleId" },
    vocabulary: { entity: "lesson", field: "lessonId" },
    grammar: { entity: "lesson", field: "lessonId" },
    quiz: { entity: "lesson", field: "lessonId" },
    question: { entity: "quiz", field: "quizId" },
    answer: { entity: "question", field: "questionId" }
};

const assertOwner = async (
    entity: OwnedEntity,
    id: string,
    userId: string
) => {
    const ownerId = await OwnershipRepository.findCourseOwnerId(entity, id);
    if (ownerId === null) {
        throw new ApiError(404, `${entity} not found`);
    }
    if (ownerId !== userId) {
        throw new ApiError(
            403,
            "You can only manage content in your own courses"
        );
    }
};

const CheckOwnership = (entity: OwnedEntity) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const user = req.user;
        if (!user) {
            throw new ApiError(401, "Unauthorized");
        }

        if (user.role === "ADMIN") {
            return next();
        }

        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError(400, "Invalid id");
        }
        if (id) {
            await assertOwner(entity, id, user.userId);
        }

        const parent = PARENT[entity];
        if (parent) {
            const parentId = req.body?.[parent.field];
            if (typeof parentId === "string") {
                await assertOwner(parent.entity, parentId, user.userId);
            }
        }

        next();
    };
};

export default CheckOwnership;