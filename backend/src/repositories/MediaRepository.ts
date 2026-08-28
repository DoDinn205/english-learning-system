import prisma from "../config/Prisma";
import { MediaData } from "../types/Media";

class MediaRepository {
    public async findAll() {
        return prisma.media.findMany({
            orderBy: {
                fileName: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.media.findUnique({
            where: {
                id
            }
        });
    }
    public async isUsed(id: string) {
        const [courseCount, grammarCount] = await Promise.all([
            prisma.course.count({
                where: {
                    thumbnailId: id
                }
            }),
            prisma.grammar.count({
                where: {
                    imageId: id
                }
            })
        ]);
        return courseCount > 0 || grammarCount > 0;
    }
    public async create(data: MediaData) {
        return prisma.media.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<MediaData>
    ) {
        return prisma.media.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.media.delete({
            where: {
                id
            }
        });
    }
}

export default new MediaRepository();