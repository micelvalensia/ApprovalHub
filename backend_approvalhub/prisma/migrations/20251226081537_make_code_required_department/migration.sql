/*
  Warnings:

  - Made the column `code` on table `departments` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "departments" ALTER COLUMN "code" SET NOT NULL;
