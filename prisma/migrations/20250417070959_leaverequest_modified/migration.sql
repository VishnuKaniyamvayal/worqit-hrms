/*
  Warnings:

  - Added the required column `is_half_day` to the `LeaveRequest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `leaverequest` ADD COLUMN `is_half_day` BOOLEAN NOT NULL;
