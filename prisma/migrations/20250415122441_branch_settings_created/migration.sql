/*
  Warnings:

  - You are about to drop the column `approver_id` on the `leaverequest` table. All the data in the column will be lost.
  - Added the required column `approved_by` to the `LeaveRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `isEmergency` to the `LeaveRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reason` to the `LeaveRequest` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `leaverequest` DROP FOREIGN KEY `LeaveRequest_approver_id_fkey`;

-- DropIndex
DROP INDEX `LeaveRequest_approver_id_fkey` ON `leaverequest`;

-- AlterTable
ALTER TABLE `leaverequest` DROP COLUMN `approver_id`,
    ADD COLUMN `approved_by` JSON NOT NULL,
    ADD COLUMN `current_approver_id` VARCHAR(191) NULL,
    ADD COLUMN `isEmergency` BOOLEAN NOT NULL,
    ADD COLUMN `reason` VARCHAR(191) NOT NULL,
    ADD COLUMN `status` ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED') NOT NULL DEFAULT 'PENDING';

-- CreateTable
CREATE TABLE `branch_settings` (
    `id` VARCHAR(191) NOT NULL,
    `branch_id` VARCHAR(191) NOT NULL,
    `casual_leave_per_unit` INTEGER NOT NULL DEFAULT 6,
    `casual_leave_months` INTEGER NOT NULL DEFAULT 3,
    `work_hours_per_day` DOUBLE NOT NULL DEFAULT 8.0,
    `punch_grace_minutes` INTEGER NOT NULL DEFAULT 30,
    `leave_request_order` JSON NOT NULL,
    `leave_request_order_emergency` JSON NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `branch_settings_branch_id_key`(`branch_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `LeaveRequest` ADD CONSTRAINT `LeaveRequest_current_approver_id_fkey` FOREIGN KEY (`current_approver_id`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `branch_settings` ADD CONSTRAINT `branch_settings_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
