CREATE DATABASE IF NOT EXISTS `bookvault`
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE `bookvault`;

CREATE TABLE IF NOT EXISTS `contact_messages` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `full_name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(190) NOT NULL,
    `phone_number` VARCHAR(30) DEFAULT NULL,
    `subject` VARCHAR(120) NOT NULL,
    `message` TEXT NOT NULL,
    `is_subscribed` TINYINT(1) NOT NULL DEFAULT 0,
    `submitted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_contact_email` (`email`),
    KEY `idx_contact_submitted_at` (`submitted_at`)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;
