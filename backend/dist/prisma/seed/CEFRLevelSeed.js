"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCEFRLevel = seedCEFRLevel;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedCEFRLevel() {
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
