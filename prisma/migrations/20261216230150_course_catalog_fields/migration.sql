-- AlterTable
ALTER TABLE "courses" ADD COLUMN     "accent" TEXT NOT NULL DEFAULT 'red',
ADD COLUMN     "durationWeeks" INTEGER,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'published',
ADD COLUMN     "syllabus" JSONB;
