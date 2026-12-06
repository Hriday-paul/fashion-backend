-- AlterTable
ALTER TABLE "brands" ADD COLUMN     "isCustom" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "brands_isCustom_idx" ON "brands"("isCustom");
