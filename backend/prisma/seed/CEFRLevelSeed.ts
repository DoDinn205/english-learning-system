import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedCEFRLevel() {
    await prisma.cEFRLevel.createMany({
        data: [
            {
                code: "A1",
                name: "Beginner"
            },
            {
                code: "A2",
                name: "Elementary"
            },
            {
                code: "B1",
                name: "Intermediate"
            },
            {
                code: "B2",
                name: "Upper Intermediate"
            },
            {
                code: "C1",
                name: "Advanced"
            }
        ],
        skipDuplicates: true
    });

    console.log("✅ CEFR Level seeded");
}