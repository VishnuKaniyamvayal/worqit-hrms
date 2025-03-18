/*
  Warnings:

  - Made the column `branch_id` on table `work_calendar` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `work_calendar` MODIFY `branch_id` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `work_calendar` ADD CONSTRAINT `work_calendar_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
