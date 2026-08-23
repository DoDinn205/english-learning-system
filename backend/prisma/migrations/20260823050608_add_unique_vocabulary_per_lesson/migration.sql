/*
  Warnings:

  - A unique constraint covering the columns `[lessonId,word]` on the table `Vocabulary` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Vocabulary_lessonId_word_key" ON "Vocabulary"("lessonId", "word");
