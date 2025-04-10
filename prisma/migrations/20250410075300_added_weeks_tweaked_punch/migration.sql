/*
  Warnings:

  - The values [LEAVE] on the enum `attendance_status` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `weekoffMapId` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `attendance` MODIFY `status` ENUM('PRESENT', 'ABSENT', 'HALF_DAY', 'WEEK_OFF', 'WEEK_OFF_HALF', 'CASUAL_LEAVE', 'CASUAL_LEAVE_HALF', 'OFF_DAY_PRESENT', 'HOLIDAY', 'RESTRICTED_HOLIDAY', 'ON_DUTY', 'PENDING') NOT NULL DEFAULT 'ABSENT';

-- AlterTable
ALTER TABLE `punches` ADD COLUMN `comments` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `users` ADD COLUMN `Week_off` ENUM('SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY') NOT NULL DEFAULT 'SUNDAY',
    ADD COLUMN `weekoffMapId` VARCHAR(191) NOT NULL;
