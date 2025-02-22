-- DropForeignKey
ALTER TABLE `designations` DROP FOREIGN KEY `designations_branch_id_fkey`;

-- DropForeignKey
ALTER TABLE `shifts` DROP FOREIGN KEY `shifts_branch_id_fkey`;

-- DropForeignKey
ALTER TABLE `users` DROP FOREIGN KEY `users_branch_id_fkey`;

-- DropIndex
DROP INDEX `designations_branch_id_fkey` ON `designations`;

-- DropIndex
DROP INDEX `shifts_branch_id_fkey` ON `shifts`;

-- DropIndex
DROP INDEX `users_branch_id_fkey` ON `users`;

-- AlterTable
ALTER TABLE `designations` MODIFY `branch_id` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `shifts` MODIFY `branch_id` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `users` MODIFY `branch_id` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `designations` ADD CONSTRAINT `designations_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `shifts` ADD CONSTRAINT `shifts_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
