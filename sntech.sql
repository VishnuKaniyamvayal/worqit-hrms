-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 26, 2025 at 08:10 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sntech`
--

-- --------------------------------------------------------

--
-- Table structure for table `addresses`
--

CREATE TABLE `addresses` (
  `id` varchar(191) NOT NULL,
  `house_number` varchar(191) NOT NULL,
  `street_name` varchar(191) NOT NULL,
  `landmark` varchar(191) DEFAULT NULL,
  `district` varchar(191) NOT NULL,
  `state` varchar(191) NOT NULL,
  `country` varchar(191) NOT NULL,
  `pincode` varchar(191) NOT NULL,
  `emergency_phone` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `addresses`
--

INSERT INTO `addresses` (`id`, `house_number`, `street_name`, `landmark`, `district`, `state`, `country`, `pincode`, `emergency_phone`, `created_at`) VALUES
('07c88021-8253-48d8-a0b7-f8d2120d7078', '5/245 B', 'Machanthode', 'Near Church', 'Palakkad', 'Kerala', 'India', '987654', '9898227189', '2025-04-16 05:33:52.570'),
('1', '5/125', 'Bharathiyar Nagar', 'Near Temple', 'Coimbatore', 'Tamil Nadu', 'India', '654645', '7687879897', NULL),
('19862d32-0c05-4790-a8fe-510f0f005b5a', '2/000B', 'Cb Colony', 'Near mosque', 'Nilgiris', 'TamilNadu', 'India', '098765', '7878787878', '2025-04-07 11:23:41.607'),
('2e3c9849-6f4e-4438-bec0-4aa4eed828b1', '5/245 B', 'Sameole', 'Near Temple', 'Nilgiris', 'Tamil Nadu', 'India', '767671', '8798098871', '2025-04-07 12:10:20.383'),
('90ed4a5c-0bea-44f6-8960-347abefc871d', 'Sample', 'asdasdads', 'asdasdasda', 'asdasd', 'mbkjk', 'India', 'ughjkkkjh', '0987654', '2025-04-16 05:48:43.941'),
('9c203bac-55db-4d03-b9e0-16ca2a84ad4e', '5/245 B', 'Ooty', 'Near Factory', 'Nilgiris', 'Tamil Nadu', 'India', '643333', '7890987654', '2025-04-16 05:44:02.655'),
('b8f761fa-c7bc-45e4-a573-096f1b80638a', '9/1111b', 'Bathery', 'Near Mall', 'Wayanad', 'Kerala', 'India', '876655', '3456787654', '2025-04-16 05:39:08.962');

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `id` varchar(191) NOT NULL,
  `date` datetime(3) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `branch_id` varchar(191) NOT NULL,
  `shift_id` varchar(191) NOT NULL,
  `status` enum('PRESENT','ABSENT','HALF_DAY','WEEK_OFF','CASUAL_LEAVE','CASUAL_LEAVE_HALF','REPORTED_LEAVE','REPORTED_LEAVE_HALF','OFF_DAY_PRESENT','OFF_DAY_HALF','HOLIDAY_PRESENT','HOLIDAY_HALF','HOLIDAY','RESTRICTED_HOLIDAY','ON_DUTY','PENDING') NOT NULL DEFAULT 'ABSENT',
  `first_punch_in` datetime(3) DEFAULT NULL,
  `last_punch_out` datetime(3) DEFAULT NULL,
  `work_hours` double DEFAULT NULL,
  `overtime_hours` double DEFAULT NULL,
  `comments` varchar(191) DEFAULT NULL,
  `is_approved` tinyint(1) NOT NULL DEFAULT 0,
  `approved_by` varchar(191) DEFAULT NULL,
  `approved_at` datetime(3) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `date`, `user_id`, `branch_id`, `shift_id`, `status`, `first_punch_in`, `last_punch_out`, `work_hours`, `overtime_hours`, `comments`, `is_approved`, `approved_by`, `approved_at`, `created_at`, `updated_at`) VALUES
('2ada4a19-b8b1-41f0-a54b-03c341335c3a', '2025-04-09 18:30:00.000', '1', '1', '1', 'PRESENT', '2025-04-10 08:35:00.526', '2025-04-10 16:30:00.482', 7.92, 0.92, NULL, 1, NULL, NULL, '2025-04-13 07:43:55.499', '2025-04-13 07:43:55.499'),
('4801d56b-c0a5-419c-bbee-3dea6ee99f21', '2025-04-06 18:30:00.000', 'cm970pftg00041v7wyac40c87', '1', '1', 'ABSENT', '2025-04-09 16:00:00.186', '2025-04-10 17:37:32.000', 1.63, 0, NULL, 1, NULL, NULL, '2025-04-13 07:43:55.499', '2025-04-13 07:43:55.499'),
('ec93bb4f-344d-4cdd-8fa8-1e6f939c402d', '2025-04-15 07:13:59.382', 'cm96ze2bk00011v7wh8jjync3', '1', '1', 'HALF_DAY', '2025-04-06 10:30:00.457', '2025-04-06 16:00:00.431', 5.5, 0, NULL, 1, NULL, NULL, '2025-04-13 07:43:55.499', '2025-04-13 07:43:55.499'),
('ec93bb4f-344d-4cdd-8fa8-1qihdf939c402d', '2025-03-07 13:06:47.000', 'cm96ze2bk00011v7wh8jjync3', '1', '1', 'HALF_DAY', '2025-03-07 13:06:47.000', '2025-03-07 13:06:47.000', 5.5, 0, NULL, 1, NULL, NULL, '2025-03-13 07:43:55.499', '2025-03-13 07:43:55.499'),
('ec93bb4f-344d-4cdd-8fa8-1qihdf93ad402d', '2025-02-09 18:30:00.000', 'cm96ze2bk00011v7wh8jjync3', '1', '1', 'HALF_DAY', '2025-02-10 10:30:00.457', '2025-02-10 16:00:00.431', 5.5, 0, NULL, 1, NULL, NULL, '2025-02-13 07:43:55.499', '2025-02-13 07:43:55.499');

-- --------------------------------------------------------

--
-- Table structure for table `bank_details`
--

CREATE TABLE `bank_details` (
  `id` varchar(191) NOT NULL,
  `bank_name` varchar(191) NOT NULL,
  `account_holder_name` varchar(191) NOT NULL,
  `account_number` varchar(191) NOT NULL,
  `ifsc_code` varchar(191) NOT NULL,
  `branch` varchar(191) NOT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bank_details`
--

INSERT INTO `bank_details` (`id`, `bank_name`, `account_holder_name`, `account_number`, `ifsc_code`, `branch`, `created_at`) VALUES
('1', 'State Bank of India', 'Ajith Thomas', '9687618763281732', 'SBIN0009090', 'Gudalur', NULL),
('1595107d-f699-4d19-9579-0123a1982983', 'State bank of india', 'Jagin Sibi', '72728383929219', 'HJNIO9999', 'Machanthode, palakkad', '2025-04-16 05:32:23.670'),
('3af18089-dd8d-459f-8887-e1f36c8ab0f1', 'State bank of india', 'Adam Benhin', '7132981989182', 'HBHGB8888', 'Ooty', '2025-04-16 05:42:18.713'),
('8c7459c8-396b-4311-b03b-b7e60bd413a9', 'Canara Bank', 'Amal Benny', '8787777777', 'CNBK0002123', 'Belladhi, Malappuram', '2025-04-16 05:36:58.579'),
('b024ea4c-cf17-4da8-a0e3-40f7f8624aac', 'State bank of india', 'Benny Gibson', '6666444433331111', 'SINB00987', 'Gudalur', '2025-04-16 05:47:58.176'),
('c6119ce1-55d9-4a39-b5c7-1d8d5f08422e', 'Canara Bank', 'Ajay', '897878787878', 'CNBK0002123', 'Gudalur', '2025-04-07 11:21:55.572'),
('fe6fda5f-76a3-40a9-9af4-1ddf0ccddf92', 'State Bank of India', 'Jacob Joseph', '8787878787', 'SIBN00010153', 'Idukki', '2025-04-07 11:58:53.069');

-- --------------------------------------------------------

--
-- Table structure for table `branches`
--

CREATE TABLE `branches` (
  `id` varchar(191) NOT NULL,
  `branch_name` varchar(191) NOT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `branches`
--

INSERT INTO `branches` (`id`, `branch_name`, `created_at`) VALUES
('1', 'Kozhikode', NULL),
('2', 'Kannur', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `branch_settings`
--

CREATE TABLE `branch_settings` (
  `id` varchar(191) NOT NULL,
  `branch_id` varchar(191) NOT NULL,
  `casual_leave_per_unit` int(11) NOT NULL DEFAULT 6,
  `casual_leave_months` int(11) NOT NULL DEFAULT 3,
  `work_hours_per_day` double NOT NULL DEFAULT 8,
  `punch_grace_minutes` int(11) NOT NULL DEFAULT 30,
  `leave_request_order` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`leave_request_order`)),
  `leave_request_order_emergency` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`leave_request_order_emergency`)),
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `branch_settings`
--

INSERT INTO `branch_settings` (`id`, `branch_id`, `casual_leave_per_unit`, `casual_leave_months`, `work_hours_per_day`, `punch_grace_minutes`, `leave_request_order`, `leave_request_order_emergency`, `created_at`, `updated_at`) VALUES
('19fe9b95-f66a-4131-b48b-a9407962c919', '2', 8, 4, 8.3, 60, '[\"cm9ji0tee00041vvokb66g4fp\",\"1\"]', '[\"cm9ji0tee00041vvokb66g4fp\"]', '2025-04-16 08:04:10.952', '2025-04-16 11:13:50.448'),
('19fe9b95-f66a-4131-b48b-a9407962c91g', '1', 6, 3, 8.3, 60, '[\"1\"]', '[\"1\"]', '2025-04-16 08:04:10.952', '2025-04-16 15:48:00.993');

-- --------------------------------------------------------

--
-- Table structure for table `designations`
--

CREATE TABLE `designations` (
  `id` varchar(191) NOT NULL,
  `designation` varchar(191) NOT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3),
  `updated_at` datetime(3) DEFAULT NULL,
  `branch_id` varchar(191) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `designations`
--

INSERT INTO `designations` (`id`, `designation`, `created_at`, `updated_at`, `branch_id`) VALUES
('1', 'SDE1', NULL, NULL, '1'),
('2', 'SDE1', NULL, NULL, '2'),
('cm9jj5o11000d1vvorybpj724', 'SDE 2', '2025-04-16 06:08:05.605', '2025-04-16 06:08:05.605', '2');

-- --------------------------------------------------------

--
-- Table structure for table `indentities`
--

CREATE TABLE `indentities` (
  `id` varchar(191) NOT NULL,
  `pan_number` varchar(191) NOT NULL,
  `pan_image` varchar(191) NOT NULL,
  `aadhaar_number` varchar(191) NOT NULL,
  `aadhaar_image` varchar(191) NOT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `indentities`
--

INSERT INTO `indentities` (`id`, `pan_number`, `pan_image`, `aadhaar_number`, `aadhaar_image`, `created_at`) VALUES
('1', 'CDBPV12312', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMEE0mbunBN_2cKiWA0OI2AiejZl2mhlvmA&s', '234567898765432', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMEE0mbunBN_2cKiWA0OI2AiejZl2mhlvmA&s', NULL),
('cm96zf29600021v7wjewrt7i2', 'CVFNB676767', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '676567660101', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-07 11:22:17.514'),
('cm970qhur00051v7wp10h506p', '234567897654', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '3456789876543', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-07 11:59:10.563'),
('cm9jhwiik00021vvo18fg070i', '8989888888', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '1919192929314', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-16 05:32:58.940'),
('cm9ji28kn00051vvo8hcihhvy', 'NBMSO8877', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '56352826452', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-16 05:37:25.991'),
('cm9ji921h00081vvobhrqir3y', 'VNBON11231', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '9871231987477', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-16 05:42:44.117'),
('cm9jiga1r000b1vvocrmizizj', '9888998811', 'https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg', '876475178263', 'https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg', '2025-04-16 05:48:21.088');

-- --------------------------------------------------------

--
-- Table structure for table `leaverequest`
--

CREATE TABLE `leaverequest` (
  `id` varchar(191) NOT NULL,
  `from_date` datetime(3) NOT NULL,
  `to_date` datetime(3) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `branch_id` varchar(191) NOT NULL,
  `is_approved` tinyint(1) NOT NULL,
  `comments` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  `approved_by` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`approved_by`)),
  `current_approver_id` varchar(191) DEFAULT NULL,
  `isEmergency` tinyint(1) NOT NULL,
  `reason` varchar(191) NOT NULL,
  `status` enum('PENDING','APPROVED','REJECTED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  `half_time` varchar(191) DEFAULT NULL,
  `half_day` tinyint(1) NOT NULL,
  `is_casual_leave` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `leaverequest`
--

INSERT INTO `leaverequest` (`id`, `from_date`, `to_date`, `user_id`, `branch_id`, `is_approved`, `comments`, `created_at`, `updated_at`, `approved_by`, `current_approver_id`, `isEmergency`, `reason`, `status`, `half_time`, `half_day`, `is_casual_leave`) VALUES
('0dbe4938-20ae-4b01-8625-48dd3007b715', '2025-04-25 18:30:00.000', '2025-04-26 18:29:59.999', 'cm9jiex19000a1vvob0nrrhb9', '2', 1, NULL, '2025-04-18 14:49:15.948', '2025-04-18 15:46:53.339', '[\"cm9ji0tee00041vvokb66g4fp\"]', 'cm9ji0tee00041vvokb66g4fp', 1, 'eye test', 'APPROVED', '2', 1, 0),
('258ff911-54cf-4179-b7c4-7f33c9218b95', '2025-04-24 18:30:00.000', '2025-04-25 18:29:59.999', 'cm9jiex19000a1vvob0nrrhb9', '2', 0, NULL, '2025-04-18 14:48:06.238', '2025-04-18 15:47:01.770', '[]', 'cm9ji0tee00041vvokb66g4fp', 1, 'football', 'REJECTED', '', 0, 0),
('74b390a1-6c5e-438d-9f45-4750206867fd', '2025-05-13 18:30:00.000', '2025-05-14 18:29:59.999', 'cm9ji0tee00041vvokb66g4fp', '2', 0, NULL, '2025-04-17 08:22:07.538', '2025-04-17 08:22:07.538', '[]', 'cm9ji0tee00041vvokb66g4fp', 1, 'nothing', 'PENDING', '1', 1, 0),
('ac03ae27-4283-4d58-bf25-f7e95ae61d4b', '2025-04-19 18:30:00.000', '2025-04-20 18:29:59.999', 'cm9jiex19000a1vvob0nrrhb9', '2', 0, NULL, '2025-04-18 14:52:42.630', '2025-04-18 15:10:39.374', '[]', 'cm9ji0tee00041vvokb66g4fp', 0, 'xcvhbjn', 'CANCELLED', '', 0, 0),
('df290106-df10-40dd-8bbc-ff3d70d5b66c', '2025-04-24 18:30:00.000', '2025-04-25 18:29:59.999', 'cm9jiex19000a1vvob0nrrhb9', '2', 1, NULL, '2025-04-18 15:48:49.567', '2025-04-18 15:52:36.371', '[\"cm9ji0tee00041vvokb66g4fp\",\"1\"]', '1', 0, 'simple', 'APPROVED', '1', 1, 0),
('eddd357f-db5f-4d24-a55e-21cc2d004ba1', '2025-06-18 18:30:00.000', '2025-06-19 18:29:59.999', 'cm9ji0tee00041vvokb66g4fp', '2', 0, NULL, '2025-04-17 08:35:22.148', '2025-04-17 08:35:22.148', '[]', 'cm9ji0tee00041vvokb66g4fp', 0, 'fulll day ', 'PENDING', '', 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `punches`
--

CREATE TABLE `punches` (
  `id` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `branch_id` varchar(191) NOT NULL,
  `punch_time` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `punch_type` varchar(191) DEFAULT NULL,
  `device_id` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `comments` varchar(191) DEFAULT NULL,
  `emp_id` varchar(191) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `shifts`
--

CREATE TABLE `shifts` (
  `id` varchar(191) NOT NULL,
  `shift_name` varchar(191) NOT NULL,
  `shift_start` varchar(191) NOT NULL,
  `shift_end` varchar(191) NOT NULL,
  `branch_id` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `shifts`
--

INSERT INTO `shifts` (`id`, `shift_name`, `shift_start`, `shift_end`, `branch_id`, `created_at`) VALUES
('1', 'Morning Shift', '9:00:00', '16:00:00', '1', NULL),
('2', 'Night Shift', '21:00:00', '4:00:00', '1', NULL),
('3', 'Morning Shift', '9:30:00', '16:30:00', '2', NULL),
('4', 'Night Shift', '21:30:00', '4:30:00', '2', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(191) NOT NULL,
  `employee_id` varchar(191) NOT NULL,
  `user_type` enum('ADMIN','MANAGER','CASHIER','EMPLOYEE') NOT NULL,
  `employee_name` varchar(191) NOT NULL,
  `mobile_number` varchar(191) NOT NULL,
  `blood_group` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `dob` datetime(3) NOT NULL,
  `date_of_joining` datetime(3) NOT NULL,
  `branch_id` varchar(191) DEFAULT NULL,
  `designation_id` varchar(191) NOT NULL,
  `identity_id` varchar(191) DEFAULT NULL,
  `address_id` varchar(191) DEFAULT NULL,
  `bank_details_id` varchar(191) DEFAULT NULL,
  `password` varchar(191) NOT NULL DEFAULT '123456789',
  `profile` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) DEFAULT current_timestamp(3),
  `is_active` tinyint(1) NOT NULL DEFAULT 0,
  `date_of_resign` datetime(3) DEFAULT NULL,
  `week_off` enum('SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY') NOT NULL DEFAULT 'SUNDAY'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `employee_id`, `user_type`, `employee_name`, `mobile_number`, `blood_group`, `email`, `dob`, `date_of_joining`, `branch_id`, `designation_id`, `identity_id`, `address_id`, `bank_details_id`, `password`, `profile`, `created_at`, `is_active`, `date_of_resign`, `week_off`) VALUES
('1', 'ajith333', 'ADMIN', 'Ajith thomas', '9898787667', 'B+ve', 'ajith@mail.com', '2023-03-01 13:39:30.000', '2025-03-02 13:39:30.000', '1', '1', '1', '1', '1', '$2b$10$u.dze9h4oOHQ5OYSsFFCXO2QgVejCeOgccrriqZvC5lbo6Etysuvu', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9zilY2Yu2hc19pDZFxgWDTUDy5DId7ITqA&s', NULL, 1, NULL, 'SUNDAY'),
('cm96ze2bk00011v7wh8jjync3', 'ajy123', 'MANAGER', 'Ajay Satheesh', '56454598778', 'AB+ve', 'ajay@mail.com', '2025-04-07 11:20:35.345', '2025-04-07 11:20:35.345', '1', '1', 'cm96zf29600021v7wjewrt7i2', '19862d32-0c05-4790-a8fe-510f0f005b5a', 'c6119ce1-55d9-4a39-b5c7-1d8d5f08422e', '$2b$10$Rz/y/ABLbO3UXrGDlBUDV.yPu8wwu9mSsFZjT1ExhTvi/OmEnTyh6', NULL, '2025-04-07 11:21:30.785', 1, NULL, 'SUNDAY'),
('cm970pftg00041v7wyac40c87', 'aju555', 'EMPLOYEE', 'Jacob Joseph', '9898989898', 'H+ve', 'aju@mail.com', '2025-04-07 11:56:05.903', '2025-04-07 11:56:05.903', '1', '1', 'cm970qhur00051v7wp10h506p', '2e3c9849-6f4e-4438-bec0-4aa4eed828b1', 'fe6fda5f-76a3-40a9-9af4-1ddf0ccddf92', '$2b$10$om1/poFSAqbjdODnvj/S1.r5KNCJsMxZ44SoQKVCsFrQoooPaauNy', NULL, '2025-04-07 11:58:21.269', 1, NULL, 'SUNDAY'),
('cm9jhuyo400011vvociwqi1l3', 'jagin123', 'EMPLOYEE', 'Jagin Sibi', '9321778822', 'O-ve', 'jagin@mail.com', '2021-11-03 18:30:00.000', '2025-04-15 18:30:00.000', '1', '1', 'cm9jhwiik00021vvo18fg070i', '07c88021-8253-48d8-a0b7-f8d2120d7078', '1595107d-f699-4d19-9579-0123a1982983', '$2b$10$Qh4CDOAApu13e8fcXa9bjeMFq6pncL/xAGVJDVuAZUZDIS92BWOia', NULL, '2025-04-16 05:31:46.423', 1, NULL, 'SUNDAY'),
('cm9ji0tee00041vvokb66g4fp', 'amal333', 'MANAGER', 'Amal Benny', '23456789876', 'I+ve', 'amal@mail.com', '2025-04-16 05:35:10.684', '2025-04-16 05:35:10.684', '2', '2', 'cm9ji28kn00051vvo8hcihhvy', 'b8f761fa-c7bc-45e4-a573-096f1b80638a', '8c7459c8-396b-4311-b03b-b7e60bd413a9', '$2b$10$QwVonWrOyf0svxiaFzmM6uPzV7PGpbdV7tqpbXZxrh2dbb3Ch4YWe', NULL, '2025-04-16 05:36:19.670', 1, NULL, 'SUNDAY'),
('cm9ji7xku00071vvo8ozaxyb1', 'adam123', 'EMPLOYEE', 'Adam Benhin', '6767182829', 'O+ve', 'adam@mail.com', '2025-04-16 05:41:00.330', '2025-04-16 05:41:00.330', '2', '2', 'cm9ji921h00081vvobhrqir3y', '9c203bac-55db-4d03-b9e0-16ca2a84ad4e', '3af18089-dd8d-459f-8887-e1f36c8ab0f1', '$2b$10$yFdH5OgYcWfXOL9zrusonubwCcPSW6yIXtQocPvZdBeDqGM1AtPpK', NULL, '2025-04-16 05:41:51.679', 1, NULL, 'SUNDAY'),
('cm9jiex19000a1vvob0nrrhb9', 'benny123', 'EMPLOYEE', 'Benny Gibson', '8989777733', 'O-ve', 'benny@mail.com', '2025-04-16 05:46:17.301', '2025-04-16 05:46:17.301', '2', '2', 'cm9jiga1r000b1vvocrmizizj', '90ed4a5c-0bea-44f6-8960-347abefc871d', 'b024ea4c-cf17-4da8-a0e3-40f7f8624aac', '$2b$10$0Z0nZMUdDkagRTLmn0aLNOVQHHP0MDTfc3yZssCINPbeOVvCgIMzK', NULL, '2025-04-16 05:47:17.565', 1, NULL, 'SUNDAY');

-- --------------------------------------------------------

--
-- Table structure for table `user_shift_assignments`
--

CREATE TABLE `user_shift_assignments` (
  `id` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `shift_id` varchar(191) NOT NULL,
  `effective_from` datetime(3) NOT NULL,
  `effective_to` datetime(3) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_shift_assignments`
--

INSERT INTO `user_shift_assignments` (`id`, `user_id`, `shift_id`, `effective_from`, `effective_to`, `created_at`, `updated_at`) VALUES
('1', '1', '1', '2025-04-03 14:58:03.000', '2025-04-07 10:00:57.757', '2025-04-02 15:00:11.000', '2025-04-07 10:00:58.677'),
('105ac301-e90a-4124-9d6a-839f4b7455ae', 'cm9jiex19000a1vvob0nrrhb9', '4', '2025-04-16 05:48:25.245', NULL, '2025-04-16 05:48:25.245', '2025-04-16 05:48:25.239'),
('1e84744f-b215-42be-85a6-227d1b6882a4', 'cm9jhuyo400011vvociwqi1l3', '1', '2025-04-16 05:33:10.716', NULL, '2025-04-16 05:33:10.716', '2025-04-16 05:33:10.709'),
('317d5dd0-6ba6-488f-90cb-45e018192061', 'cm9ji0tee00041vvokb66g4fp', '3', '2025-04-16 05:37:33.222', NULL, '2025-04-16 05:37:33.222', '2025-04-16 05:37:33.223'),
('3853553e-b25a-4211-b82c-62199d6eb76d', 'cm970pftg00041v7wyac40c87', '1', '2025-04-10 12:45:14.736', NULL, '2025-04-10 12:45:14.736', '2025-04-10 12:45:15.074'),
('88a6a3e6-3380-4b42-8847-459bf4823861', '1', '1', '2025-04-07 10:00:57.757', NULL, '2025-04-07 10:00:57.757', '2025-04-07 10:00:58.677'),
('aa33514e-1c72-404a-88b5-5e5c71f6b2a6', 'cm970pftg00041v7wyac40c87', '4', '2025-04-07 12:19:52.084', '2025-04-10 12:45:14.736', '2025-04-07 12:19:52.084', '2025-04-10 12:45:15.074'),
('c1d6e52a-d666-45cf-8cf5-22764edbe35e', 'cm9ji7xku00071vvo8ozaxyb1', '3', '2025-04-16 05:42:48.429', NULL, '2025-04-16 05:42:48.429', '2025-04-16 05:42:48.429'),
('ce2b4c75-ff34-489d-b74c-3ff5c22245fc', 'cm970pftg00041v7wyac40c87', '3', '2025-04-07 12:02:01.988', '2025-04-07 12:19:52.084', '2025-04-07 12:02:01.988', '2025-04-07 12:19:52.647'),
('lkjhgfdsasdfghjk', 'cm96ze2bk00011v7wh8jjync3', '1', '2025-04-10 18:10:54.000', NULL, '2025-04-10 18:10:54.000', '2025-04-07 12:19:52.647');

-- --------------------------------------------------------

--
-- Table structure for table `work_calendar`
--

CREATE TABLE `work_calendar` (
  `id` varchar(191) NOT NULL,
  `date` datetime(3) NOT NULL,
  `is_working_day` tinyint(1) NOT NULL DEFAULT 1,
  `description` varchar(191) DEFAULT NULL,
  `branch_id` varchar(191) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `work_calendar`
--

INSERT INTO `work_calendar` (`id`, `date`, `is_working_day`, `description`, `branch_id`, `created_at`, `updated_at`) VALUES
('0f90c7ca-09cf-4caa-96cb-387ef76e7cfa', '2025-03-17 18:30:00.000', 0, 'asd', '2', '2025-03-18 13:13:11.138', '2025-03-18 13:13:11.138'),
('3d3e7d9f-16f1-42b7-a346-043fce0a4f86', '2025-04-16 18:30:00.000', 0, 'Testing new', '1', '2025-04-10 14:03:34.812', '2025-04-10 14:03:34.812'),
('3e735d72-1253-49d9-bd97-2af8a392cc0b', '2025-04-17 18:30:00.000', 0, 'new test data', '2', '2025-04-15 07:13:59.382', '2025-04-15 07:13:59.382'),
('508eccf5-20ee-4298-8a2d-d26fbb998fd1', '2025-04-15 18:30:00.000', 0, 'Send Matching Account to Lead Routing', '1', '2025-04-10 13:28:08.653', '2025-04-10 13:28:08.653'),
('a4437fb9-da54-4b04-9a38-0dff26997881', '2025-03-13 18:30:00.000', 0, 'kannur', '1', '2025-03-18 13:15:22.931', '2025-03-18 13:15:22.931'),
('d04c5467-c1e4-4300-82bb-a07625e2d285', '2025-03-13 18:30:00.000', 0, 'kannur', '2', '2025-03-18 13:15:07.407', '2025-03-18 13:15:07.407'),
('ef68941c-5ea7-4a2d-9e05-4584410613d7', '2025-03-04 18:30:00.000', 0, 'Completed', '2', '2025-03-18 13:11:14.642', '2025-03-18 13:11:14.642'),
('f5dc21a8-23ea-449c-be9a-0c829a53f1c2', '2025-03-09 18:30:00.000', 0, 'Simply', '2', '2025-03-18 12:26:07.533', '2025-03-18 12:26:07.533');

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('02762c11-d9ba-47b5-bd46-2c3146b10294', '3390eb603eb3825dce549889451eb750673affe662deaae3ab26ab4460444db1', '2025-04-10 08:11:57.821', '20250410080954_spelling_errors_cleared', NULL, NULL, '2025-04-10 08:11:56.812', 1),
('0c987a70-819c-4681-9804-4ae94676ed3d', '1652047ec587ff699f45c187b55b5946b29eb87b602a5285e15a5448211e0885', '2025-04-10 09:42:31.005', '20250410093946_spelling_errors_cleared3', NULL, NULL, '2025-04-10 09:42:28.975', 1),
('102d64e1-106b-4e1d-b0b9-38e4398a2273', '6c0389ba96dcd3b6ad22266308158b7caf313d275bb8d16260f11275cc844700', '2025-04-17 07:12:50.465', '20250417070959_leaverequest_modified', NULL, NULL, '2025-04-17 07:12:49.793', 1),
('15e53bf8-d90a-4bde-bfb2-12fbb4cef558', 'c978f306ef9f12e1ed5bb54db1a4e4c9705eec8167e3a208ad405a89ddc25b7c', '2025-03-18 04:55:53.944', '20241230065943_patch_profile', NULL, NULL, '2025-03-18 04:55:53.783', 1),
('1b3fc5d9-e3e5-4e05-b9a0-cfbf91d0e663', 'de7c1e3c3e361392f38a0c4a3ffb7a8ed12c110753c1340c39f9677322f47097', '2025-03-18 04:56:24.373', '20250306103247_added_punches_and_attendance', NULL, NULL, '2025-03-18 04:56:16.820', 1),
('1bbd3d6b-a559-44dc-b0cc-592cbcf5bc4c', '77b5297f8f52262ea0ee53c90b45b93862b53f5a47c005bbdbd8bf4a76262ead', '2025-03-18 04:56:11.316', '20250222092016_test_migration', NULL, NULL, '2025-03-18 04:56:05.083', 1),
('1f73de3c-aea9-44de-94a6-7f8bbb467c13', '9f60671913759f4f46c32eb80e3174b2d0810c8fbef3ea6670bf56bd7feb0486', '2025-03-18 04:55:59.571', '20250105142939_some_fields_changed_to_optional', NULL, NULL, '2025-03-18 04:55:55.876', 1),
('225064ce-ef87-4048-959d-6294e1357b93', 'bbd0886bde38a5bd2369401d332ef99b247e72ee60fc98f6dccc07932fb0375a', '2025-03-18 04:55:54.822', '20241230151708_created_at_added', NULL, NULL, '2025-03-18 04:55:54.018', 1),
('248beb4c-2ed1-445e-bcc8-f1e078ba7398', 'f4b2accd280dff33caf206d9829d8c3e2252f441ed05f97b14c5d02fcfb4a082', '2025-04-10 14:14:54.544', '20250410141022_attendance_status_changed', NULL, NULL, '2025-04-10 14:14:53.253', 1),
('2888a918-09ae-4355-b29e-8d6930315e6d', '6a5587a86651905f5951ac4459d35b56e4cef2301d2a358419d84a3089ae1238', '2025-04-24 05:20:12.905', '20250424051544_punch_updated', NULL, NULL, '2025-04-24 05:20:12.184', 1),
('32484ab5-ef3e-43d6-b094-0e9a269c579d', 'a797aafa81970bbad51d2307bbcb9f40e6a4c106a4926e4a33371fa5ff3b7f43', '2025-04-23 15:42:22.861', '20250423153725_attendance_status_tweak', NULL, NULL, '2025-04-23 15:42:20.828', 1),
('67136f30-5c56-4b88-8cee-6106690da289', 'aceccf772c291f11c14d6ca0fa7b4526565d803eb80c855a3036161993f5816c', '2025-04-16 15:18:39.638', '20250416151555_leave_request_tweak', NULL, NULL, '2025-04-16 15:18:36.967', 1),
('6ff46fd8-d407-44ec-ada0-e8cbebb02f80', 'b56239e9c710939168334b06eec8cddb713002cb663cea4bd9283579e47809e9', '2025-04-21 14:39:26.978', '20250421143441_leave_req_tweak', NULL, NULL, '2025-04-21 14:39:26.815', 1),
('843bd484-d2f4-4877-8f0b-14f8ef10dee4', '276293298b4580dcff064448d3b385c25c99b048ddf074d8873bce994a80180f', '2025-03-18 04:55:55.847', '20250101102256_date_of_resignation_added', NULL, NULL, '2025-03-18 04:55:55.551', 1),
('8ae72d69-eb3e-43d4-8f6c-4db78ed073f0', 'd05a2129cc50c06911b5de0049e6ea09f123192a2d5f63b88da0e498cc554978', '2025-04-17 07:37:35.345', '20250417073402_leaverequest_modified2', NULL, NULL, '2025-04-17 07:37:34.685', 1),
('919e6672-b6c3-4e3b-b94d-392c96df946a', '6358f114015ae0b33f94f02314e2e84be33b92c527f9bbbb9f42071d30418680', '2025-03-18 04:55:55.365', '20250101101553_added_is_active_to_users', NULL, NULL, '2025-03-18 04:55:54.867', 1),
('97c30d68-3e96-4723-a5a2-ed205898349d', '13422e3493eb51e7b46cf6e5828380b42ecc6f9e41dda7c5485b1229e6fcda04', '2025-03-18 04:56:16.791', '20250303081628_created_at_fixed', NULL, NULL, '2025-03-18 04:56:11.352', 1),
('9aca465e-59a5-41f6-a89d-fceafad92b1d', '45798b07bd0c47efe9ba7df261ded0c3d04630be9ea5fb417312bf68edd1a3fc', '2025-04-15 12:29:26.542', '20250415122441_branch_settings_created', NULL, NULL, '2025-04-15 12:29:20.857', 1),
('b03b02d7-2c0b-47bb-8c81-c1cd7094f982', '3209477503ccdc5128876d0434b6d11040ab827b73afc3d8fb4d69d376a96248', '2025-03-18 04:55:53.755', '20241229091918_patch_password_added', NULL, NULL, '2025-03-18 04:55:53.472', 1),
('b793b7d5-e6a7-4791-9acb-e87aa38d99ec', '3886c61e9a78dbd9d7b23ad0955f079bc0aa773192c51a16bd4f2172f85945e6', '2025-03-18 04:56:05.026', '20250222090536_branch_shift_and_designations_added', NULL, NULL, '2025-03-18 04:55:59.600', 1),
('cd0ac8e5-316a-4f34-91d9-406e9466fdee', 'ac22242539658888523dd53e534a562067460e659992d3c75db7c50c21721c15', '2025-04-17 08:16:45.279', '20250417081226_leave_request_tweak7', NULL, NULL, '2025-04-17 08:16:44.528', 1),
('d3aa52c7-05b9-40d0-94ea-fa215debac4c', 'f10d77c8bba61a434db89a2532a27988cb5d28ab8a997536592344ba1eae2201', '2025-04-15 10:25:46.851', '20250415102105_leave_request_added', NULL, NULL, '2025-04-15 10:25:26.974', 1),
('d59cc313-3dcf-4b10-bb75-aa35a8099291', 'edd0e9df7935c495b70429e62647bfe3933a77c3c65b12bd30ac8caa38fc1312', '2025-03-18 04:55:53.442', '20241229070236_users_added', NULL, NULL, '2025-03-18 04:55:46.124', 1),
('ecd10d54-913f-44aa-98ae-bf81032adffc', '7a57d5fa02a45a50ac78631457e345e367ff4f9cfbf5bc81065e8308a567f500', '2025-03-18 12:55:51.077', '20250318125412_branch_is_mandatory_for_workcalendar', NULL, NULL, '2025-03-18 12:55:48.463', 1),
('ecec612d-eb43-4f00-b0a2-d58ae389e7bc', '17d9997c27fdb31e0b8784426b25a05856decb877a28954c5fe958636978cdd7', '2025-04-10 07:57:13.877', '20250410075300_added_weeks_tweaked_punch', NULL, NULL, '2025-04-10 07:57:11.798', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `addresses`
--
ALTER TABLE `addresses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `attendance_date_user_id_key` (`date`,`user_id`),
  ADD KEY `attendance_user_id_date_idx` (`user_id`,`date`),
  ADD KEY `attendance_branch_id_date_idx` (`branch_id`,`date`),
  ADD KEY `attendance_date_idx` (`date`),
  ADD KEY `attendance_shift_id_fkey` (`shift_id`);

--
-- Indexes for table `bank_details`
--
ALTER TABLE `bank_details`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `bank_details_account_number_key` (`account_number`);

--
-- Indexes for table `branches`
--
ALTER TABLE `branches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `branch_settings`
--
ALTER TABLE `branch_settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `branch_settings_branch_id_key` (`branch_id`);

--
-- Indexes for table `designations`
--
ALTER TABLE `designations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `designations_branch_id_fkey` (`branch_id`);

--
-- Indexes for table `indentities`
--
ALTER TABLE `indentities`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `indentities_pan_number_key` (`pan_number`),
  ADD UNIQUE KEY `indentities_aadhaar_number_key` (`aadhaar_number`);

--
-- Indexes for table `leaverequest`
--
ALTER TABLE `leaverequest`
  ADD PRIMARY KEY (`id`),
  ADD KEY `LeaveRequest_user_id_fkey` (`user_id`),
  ADD KEY `LeaveRequest_branch_id_fkey` (`branch_id`),
  ADD KEY `LeaveRequest_current_approver_id_fkey` (`current_approver_id`);

--
-- Indexes for table `punches`
--
ALTER TABLE `punches`
  ADD PRIMARY KEY (`id`),
  ADD KEY `punches_user_id_punch_time_idx` (`user_id`,`punch_time`),
  ADD KEY `punches_branch_id_punch_time_idx` (`branch_id`,`punch_time`),
  ADD KEY `punches_punch_time_idx` (`punch_time`);

--
-- Indexes for table `shifts`
--
ALTER TABLE `shifts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `shifts_branch_id_fkey` (`branch_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_employee_id_key` (`employee_id`),
  ADD UNIQUE KEY `users_email_key` (`email`),
  ADD UNIQUE KEY `users_identity_id_key` (`identity_id`),
  ADD UNIQUE KEY `users_address_id_key` (`address_id`),
  ADD UNIQUE KEY `users_bank_details_id_key` (`bank_details_id`),
  ADD KEY `users_designation_id_fkey` (`designation_id`),
  ADD KEY `users_branch_id_fkey` (`branch_id`);

--
-- Indexes for table `user_shift_assignments`
--
ALTER TABLE `user_shift_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_shift_assignments_user_id_effective_from_effective_to_idx` (`user_id`,`effective_from`,`effective_to`),
  ADD KEY `user_shift_assignments_shift_id_fkey` (`shift_id`);

--
-- Indexes for table `work_calendar`
--
ALTER TABLE `work_calendar`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `work_calendar_date_branch_id_key` (`date`,`branch_id`),
  ADD KEY `work_calendar_branch_id_fkey` (`branch_id`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `attendance_shift_id_fkey` FOREIGN KEY (`shift_id`) REFERENCES `shifts` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `attendance_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `branch_settings`
--
ALTER TABLE `branch_settings`
  ADD CONSTRAINT `branch_settings_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `designations`
--
ALTER TABLE `designations`
  ADD CONSTRAINT `designations_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `leaverequest`
--
ALTER TABLE `leaverequest`
  ADD CONSTRAINT `LeaveRequest_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `LeaveRequest_current_approver_id_fkey` FOREIGN KEY (`current_approver_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `LeaveRequest_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `punches`
--
ALTER TABLE `punches`
  ADD CONSTRAINT `punches_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `punches_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `shifts`
--
ALTER TABLE `shifts`
  ADD CONSTRAINT `shifts_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `addresses` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_bank_details_id_fkey` FOREIGN KEY (`bank_details_id`) REFERENCES `bank_details` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_designation_id_fkey` FOREIGN KEY (`designation_id`) REFERENCES `designations` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `users_identity_id_fkey` FOREIGN KEY (`identity_id`) REFERENCES `indentities` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `user_shift_assignments`
--
ALTER TABLE `user_shift_assignments`
  ADD CONSTRAINT `user_shift_assignments_shift_id_fkey` FOREIGN KEY (`shift_id`) REFERENCES `shifts` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `user_shift_assignments_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `work_calendar`
--
ALTER TABLE `work_calendar`
  ADD CONSTRAINT `work_calendar_branch_id_fkey` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
