/*
  Warnings:

  - Added the required column `emp_id` to the `punches` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `punches` ADD COLUMN `emp_id` VARCHAR(191) NOT NULL;
