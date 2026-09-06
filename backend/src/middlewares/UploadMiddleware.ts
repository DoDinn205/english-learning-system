import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath = path.join(
    process.cwd(),
    "uploads"
);

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, {
        recursive: true
    });
}

const storage = multer.diskStorage({
    destination: (
        req,
        file,
        callback
    ) => {
        callback(null, uploadPath);
    },

    filename: (
        req,
        file,
        callback
    ) => {
        const uniqueName =
            `${Date.now()}-${Math.round(
                Math.random() * 1e9
            )}`;

        const extension =
            path.extname(file.originalname);

        callback(
            null,
            `${uniqueName}${extension}`
        );
    }
});

const fileFilter = (
    req: Express.Request,
    file: Express.Multer.File,
    callback: multer.FileFilterCallback
) => {
    const allowedMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    const allowedExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".webp"
    ];

    const extension = path.extname(
        file.originalname
    ).toLowerCase();

    const isValidMimeType =
        allowedMimeTypes.includes(file.mimetype);

    const isValidExtension =
        allowedExtensions.includes(extension);

    if (isValidMimeType || isValidExtension) {
        callback(null, true);
    } else {
        callback(
            new Error(
                "Only JPG, JPEG, PNG and WEBP images are allowed"
            )
        );
    }
};


const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

export default upload;