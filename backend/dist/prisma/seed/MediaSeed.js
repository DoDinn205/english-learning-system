"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedMedia = seedMedia;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedMedia() {
    await prisma.media.createMany({
        data: [
            {
                fileName: "default-avatar.png",
                fileUrl: "/uploads/avatar/default-avatar.png",
                mimeType: "image/png",
                fileSize: 24576
            },
            {
                fileName: "course-a1.jpg",
                fileUrl: "/uploads/course/course-a1.jpg",
                mimeType: "image/jpeg",
                fileSize: 105233
            },
            {
                fileName: "course-a2.jpg",
                fileUrl: "/uploads/course/course-a2.jpg",
                mimeType: "image/jpeg",
                fileSize: 113502
            },
            {
                fileName: "hello.png",
                fileUrl: "/uploads/vocabulary/hello.png",
                mimeType: "image/png",
                fileSize: 22455
            },
            {
                fileName: "grammar-present-simple.jpg",
                fileUrl: "/uploads/grammar/present-simple.jpg",
                mimeType: "image/jpeg",
                fileSize: 90442
            }
        ]
    });
    console.log("✅ Media seeded");
}
