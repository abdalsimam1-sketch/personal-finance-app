-- CreateTable
CREATE TABLE "Budget" (
    "id" TEXT NOT NULL,
    "category" "CATEGORY" NOT NULL,
    "userId" TEXT NOT NULL,
    "max" DECIMAL(12,2) NOT NULL,
    "color" TEXT NOT NULL,

    CONSTRAINT "Budget_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Budget_userId_category_key" ON "Budget"("userId", "category");

-- CreateIndex
CREATE UNIQUE INDEX "Budget_userId_color_key" ON "Budget"("userId", "color");

-- AddForeignKey
ALTER TABLE "Budget" ADD CONSTRAINT "Budget_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
