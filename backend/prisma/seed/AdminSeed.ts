import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function seedAdmin() {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
        throw new Error(
            "Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env"
        );
    }
    const adminRole = await prisma.role.findUnique({
        where: { name: "ADMIN" }
    });
    if (!adminRole) {
        throw new Error("ADMIN role not found. Run seedRole first.");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.upsert({
        where: { email },
        update: {},
        create: {
            fullName: "System Admin",
            email,
            password: hashedPassword,
            roleId: adminRole.id
        }
    });
    console.log("Admin seeded");
}