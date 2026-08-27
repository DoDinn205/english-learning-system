-- AlterTable
ALTER TABLE "QuizAttempt" ALTER COLUMN "score" SET DEFAULT 0;

-- CreateTable
CREATE TABLE "QuizAttemptAnswer" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QuizAttemptAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QuizAttemptSelectedAnswer" (
    "id" TEXT NOT NULL,
    "attemptAnswerId" TEXT NOT NULL,
    "answerId" TEXT NOT NULL,

    CONSTRAINT "QuizAttemptSelectedAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "QuizAttemptAnswer_attemptId_questionId_key" ON "QuizAttemptAnswer"("attemptId", "questionId");

-- CreateIndex
CREATE UNIQUE INDEX "QuizAttemptSelectedAnswer_attemptAnswerId_answerId_key" ON "QuizAttemptSelectedAnswer"("attemptAnswerId", "answerId");

-- AddForeignKey
ALTER TABLE "QuizAttemptAnswer" ADD CONSTRAINT "QuizAttemptAnswer_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "QuizAttempt"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuizAttemptAnswer" ADD CONSTRAINT "QuizAttemptAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuizAttemptSelectedAnswer" ADD CONSTRAINT "QuizAttemptSelectedAnswer_attemptAnswerId_fkey" FOREIGN KEY ("attemptAnswerId") REFERENCES "QuizAttemptAnswer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuizAttemptSelectedAnswer" ADD CONSTRAINT "QuizAttemptSelectedAnswer_answerId_fkey" FOREIGN KEY ("answerId") REFERENCES "Answer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
