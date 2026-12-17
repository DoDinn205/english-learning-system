# English Learning System

Hệ thống học tiếng Anh trực tuyến theo khung năng lực CEFR (A1–C1), hỗ trợ ba vai trò: quản trị viên, giảng viên và học viên. Học viên học theo khóa học → học phần → bài học, ôn từ vựng, làm quiz và tích lũy điểm kinh nghiệm (XP) để lên hạng.

> Đồ án môn học, đang được phát triển thành khóa luận tốt nghiệp.

## Tính năng

**Khách (chưa đăng nhập)**
- Xem danh sách và chi tiết khóa học đã công bố.

**Học viên (STUDENT)**
- Đăng ký, đăng nhập, quên và đặt lại mật khẩu qua email (mã OTP).
- Ghi danh khóa học, học bài, theo dõi tiến độ.
- Ôn từ vựng cá nhân.
- Làm quiz, xem kết quả; nhận XP và lên hạng (Beginner → Diamond).
- Dashboard cá nhân, quản lý hồ sơ và ảnh đại diện.

**Giảng viên (LECTURER)**
- Soạn khóa học, học phần, bài học, từ vựng, ngữ pháp.
- Soạn quiz (câu hỏi, đáp án) và công bố khi hợp lệ.

**Quản trị viên (ADMIN)**
- Quản lý người dùng, vai trò, hạng, trình độ CEFR, media.
- Quản lý ghi danh, tiến độ học, lịch sử XP, lượt làm quiz.
- Dashboard thống kê.

## Công nghệ

| Phần | Công nghệ |
|---|---|
| Backend | Node.js, Express 5, TypeScript |
| CSDL | PostgreSQL, Prisma ORM |
| Xác thực | JWT, bcrypt, phân quyền theo vai trò |
| Kiểm tra dữ liệu | zod |
| Lưu ảnh | Cloudinary (multer để nhận file) |
| Gửi email | Nodemailer |
| Frontend | React 19, TypeScript, Vite, React Router, Axios, Bootstrap 5 |

## Cấu trúc thư mục

```
english-learning-system/
├── backend/
│   ├── prisma/          # schema.prisma, migrations, seed
│   └── src/
│       ├── routes/        # khai báo đường dẫn API
│       ├── controllers/   # nhận request, trả response
│       ├── services/      # nghiệp vụ
│       ├── repositories/  # truy vấn CSDL (Prisma)
│       ├── validations/   # schema zod kiểm tra đầu vào
│       ├── dtos/          # định dạng dữ liệu trả về
│       ├── middlewares/   # xác thực, phân quyền, upload, lỗi
│       ├── config/        # biến môi trường, Cloudinary
│       └── utils/         # JWT và hàm tiện ích
└── frontend/
    └── src/
        ├── api/           # gọi API (axios)
        ├── components/
        └── pages/         # guest, auth, account, student, lecturer, admin
```

Luồng xử lý một yêu cầu ở backend: `route → middleware → controller → service → repository → PostgreSQL`.

## Yêu cầu

- Node.js (khuyến nghị bản LTS mới) và npm
- PostgreSQL
- Tài khoản Cloudinary (lưu ảnh)
- Tài khoản Gmail có bật "Mật khẩu ứng dụng" (gửi email đặt lại mật khẩu)

## Cài đặt và chạy

### 1. Backend

```bash
cd backend
npm install
```

Tạo file `backend/.env` (xem mục Biến môi trường bên dưới), sau đó:

```bash
npx prisma generate        # sinh kiểu TypeScript từ schema
npx prisma migrate deploy  # tạo bảng trong CSDL
npm run dev                # chạy ở http://localhost:3000
```

Build và chạy bản production:

```bash
npm run build
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                # mặc định http://localhost:5173
```

Frontend hiện gọi API tại `http://localhost:3000/api`, nên cần chạy backend trước.

### 3. Dữ liệu ban đầu

Hệ thống cần sẵn dữ liệu nền: các vai trò (`ADMIN`, `LECTURER`, `STUDENT`), các hạng, các mức CEFR và một tài khoản quản trị. Thiếu vai trò `STUDENT` thì không đăng ký được tài khoản.

```bash
npx prisma db seed                 # dữ liệu nền
npx tsx prisma/seedEnglishLearning.ts   # 12 khóa học mẫu A1–C1
```

Script khóa học mẫu cần có sẵn ít nhất một giảng viên trong CSDL (hoặc đặt `SEED_LECTURER_EMAIL`), nên hãy tạo giảng viên bằng tài khoản quản trị trước khi chạy.

## Biến môi trường

Tạo `backend/.env` (file này đã nằm trong `.gitignore`, tuyệt đối không commit):

```env
PORT=3000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/english_learning

JWT_SECRET=chuoi-bi-mat-dai-ngau-nhien
JWT_REFRESH_SECRET=chuoi-bi-mat-khac
JWT_EXPIRES_IN=7d

EMAIL_USER=
EMAIL_PASSWORD=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Chỉ dùng khi chạy seed khóa học
SEED_LECTURER_EMAIL=
```

## API

Mọi endpoint có tiền tố `/api`. Các nhóm chính:

`/auth`, `/users`, `/roles`, `/ranks`, `/cefr-levels`, `/media`, `/courses`, `/modules`, `/lessons`, `/vocabularies`, `/grammars`, `/quizzes`, `/questions`, `/answers`, `/quiz-attempts`, `/enrollments`, `/user-lesson-progress`, `/user-vocabularies`, `/xp-histories`, `/admin-dashboard`.

Các endpoint được bảo vệ cần header `Authorization: Bearer <token>`.

## Mô hình dữ liệu

Các thực thể chính: `User`, `Role`, `Rank`, `CEFRLevel`, `Course`, `Module`, `Lesson`, `Vocabulary`, `Grammar`, `Quiz`, `Question`, `Answer`, `Enrollment`, `UserLessonProgress`, `UserVocabulary`, `QuizAttempt`, `XPHistory`. Chi tiết xem `backend/prisma/schema.prisma`.

## Hạn chế hiện tại và hướng phát triển

- Chưa có kiểm thử tự động.
- Địa chỉ API ở frontend đang viết cứng, chưa dùng biến môi trường.
- Một số kiểm tra phân quyền và ghi danh ở backend cần được siết chặt.
- Hướng phát triển: ôn tập từ vựng theo lặp lại ngắt quãng, gắn nhãn kiến thức cho câu hỏi, phân tích học tập cho giảng viên, và tích hợp mô hình ngôn ngữ lớn có kiểm soát (giảng viên duyệt trước khi xuất bản).

## Tác giả

Đỗ Phú Điền — <Trường Đại học Mở TP. HCM, Khoa CNTT, GVHD: Hồ Hướng THiên>