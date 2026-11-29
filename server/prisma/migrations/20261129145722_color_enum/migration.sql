/*
  Warnings:

  - Changed the type of `color` on the `Budget` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Budget" DROP COLUMN "color",
ADD COLUMN     "color" "COLOR" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Budget_userId_color_key" ON "Budget"("userId", "color");
