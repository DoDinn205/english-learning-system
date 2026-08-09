"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedRole = seedRole;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedRole() {
    await prisma.role.createMany({
        data: [
            { name: "ADMIN" },
            { name: "LECTURER" },
            { name: "STUDENT" }
        ],
        skipDuplicates: true
    });
    console.log("✅ Role seeded");
}
