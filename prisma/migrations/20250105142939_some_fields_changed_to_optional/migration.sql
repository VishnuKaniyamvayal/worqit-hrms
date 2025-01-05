-- DropForeignKey
ALTER TABLE `users` DROP FOREIGN KEY `users_address_id_fkey`;

-- DropForeignKey
ALTER TABLE `users` DROP FOREIGN KEY `users_bank_details_id_fkey`;

-- DropForeignKey
ALTER TABLE `users` DROP FOREIGN KEY `users_identity_id_fkey`;

-- AlterTable
ALTER TABLE `users` MODIFY `identity_id` VARCHAR(191) NULL,
    MODIFY `address_id` VARCHAR(191) NULL,
    MODIFY `bank_details_id` VARCHAR(191) NULL,
    MODIFY `is_active` BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_identity_id_fkey` FOREIGN KEY (`identity_id`) REFERENCES `indentities`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `addresses`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_bank_details_id_fkey` FOREIGN KEY (`bank_details_id`) REFERENCES `bank_details`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
