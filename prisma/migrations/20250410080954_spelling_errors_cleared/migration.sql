/*
  Warnings:

  - You are about to drop the column `Week_off` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `weekoffMapId` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `users` DROP COLUMN `Week_off`,
    DROP COLUMN `weekoffMapId`,
    ADD COLUMN `week_off` ENUM('SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY') NOT NULL DEFAULT 'SUNDAY';
