/*
  Warnings:

  - The values [WEEK_OFF_HALF] on the enum `attendance_status` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `attendance` MODIFY `status` ENUM('PRESENT', 'ABSENT', 'HALF_DAY', 'WEEK_OFF', 'CASUAL_LEAVE', 'CASUAL_LEAVE_HALF', 'OFF_DAY_PRESENT', 'OFF_DAY_HALF', 'HOLIDAY', 'RESTRICTED_HOLIDAY', 'ON_DUTY', 'PENDING') NOT NULL DEFAULT 'ABSENT';
