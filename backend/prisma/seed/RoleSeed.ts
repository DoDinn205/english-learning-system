import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedRole() {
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