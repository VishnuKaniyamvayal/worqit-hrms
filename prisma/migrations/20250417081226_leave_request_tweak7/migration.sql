/*
  Warnings:

  - You are about to drop the column `is_half_day` on the `leaverequest` table. All the data in the column will be lost.
  - Added the required column `half_day` to the `LeaveRequest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `leaverequest` DROP COLUMN `is_half_day`,
    ADD COLUMN `half_day` BOOLEAN NOT NULL;
