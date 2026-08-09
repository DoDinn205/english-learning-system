"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedRank = seedRank;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedRank() {
    await prisma.rank.createMany({
        data: [
            {
                name: "Beginner",
                minXP: 0,
                maxXP: 199
            },
            {
                name: "Bronze",
                minXP: 200,
                maxXP: 499
            },
            {
                name: "Silver",
                minXP: 500,
                maxXP: 999
            },
            {
                name: "Gold",
                minXP: 1000,
                maxXP: 1999
            },
            {
                name: "Diamond",
                minXP: 2000,
                maxXP: 999999
            }
        ],
        skipDuplicates: true
    });
    console.log("✅ Rank seeded");
}
