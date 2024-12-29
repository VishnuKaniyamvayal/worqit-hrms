-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `employee_id` VARCHAR(191) NOT NULL,
    `user_type` ENUM('ADMIN', 'MANAGER', 'CASHIER', 'EMPLOYEE') NOT NULL,
    `employee_name` VARCHAR(191) NOT NULL,
    `mobile_number` VARCHAR(191) NOT NULL,
    `blood_group` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `dob` DATETIME(3) NOT NULL,
    `date_of_joining` DATETIME(3) NOT NULL,
    `branch_id` VARCHAR(191) NULL,
    `designation_id` VARCHAR(191) NOT NULL,
    `identity_id` VARCHAR(191) NOT NULL,
    `address_id` VARCHAR(191) NOT NULL,
    `bank_details_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `users_employee_id_key`(`employee_id`),
    UNIQUE INDEX `users_email_key`(`email`),
    UNIQUE INDEX `users_identity_id_key`(`identity_id`),
    UNIQUE INDEX `users_address_id_key`(`address_id`),
    UNIQUE INDEX `users_bank_details_id_key`(`bank_details_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `designations` (
    `id` VARCHAR(191) NOT NULL,
    `designation` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `indentities` (
    `id` VARCHAR(191) NOT NULL,
    `pan_number` VARCHAR(191) NOT NULL,
    `pan_image` VARCHAR(191) NOT NULL,
    `aadhaar_number` VARCHAR(191) NOT NULL,
    `aadhaar_image` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `indentities_pan_number_key`(`pan_number`),
    UNIQUE INDEX `indentities_aadhaar_number_key`(`aadhaar_number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `addresses` (
    `id` VARCHAR(191) NOT NULL,
    `house_number` VARCHAR(191) NOT NULL,
    `street_name` VARCHAR(191) NOT NULL,
    `landmark` VARCHAR(191) NULL,
    `district` VARCHAR(191) NOT NULL,
    `state` VARCHAR(191) NOT NULL,
    `country` VARCHAR(191) NOT NULL,
    `pincode` VARCHAR(191) NOT NULL,
    `emergency_phone` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bank_details` (
    `id` VARCHAR(191) NOT NULL,
    `bank_name` VARCHAR(191) NOT NULL,
    `account_holder_name` VARCHAR(191) NOT NULL,
    `account_number` VARCHAR(191) NOT NULL,
    `ifsc_code` VARCHAR(191) NOT NULL,
    `branch` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `bank_details_account_number_key`(`account_number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_designation_id_fkey` FOREIGN KEY (`designation_id`) REFERENCES `designations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_identity_id_fkey` FOREIGN KEY (`identity_id`) REFERENCES `indentities`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `addresses`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_bank_details_id_fkey` FOREIGN KEY (`bank_details_id`) REFERENCES `bank_details`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
