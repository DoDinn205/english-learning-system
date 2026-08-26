/*
  Warnings:

  - A unique constraint covering the columns `[questionId,orderIndex]` on the table `Answer` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Answer_questionId_orderIndex_key" ON "Answer"("questionId", "orderIndex");
