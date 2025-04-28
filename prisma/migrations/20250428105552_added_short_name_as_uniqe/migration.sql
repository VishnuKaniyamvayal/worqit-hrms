/*
  Warnings:

  - A unique constraint covering the columns `[short_name]` on the table `salary_components` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `salary_components_short_name_key` ON `salary_components`(`short_name`);
