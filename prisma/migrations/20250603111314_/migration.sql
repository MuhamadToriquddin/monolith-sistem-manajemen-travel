-- DropForeignKey
ALTER TABLE "Handle" DROP CONSTRAINT "Handle_supir_id_fkey";

-- DropForeignKey
ALTER TABLE "TotalanSupir" DROP CONSTRAINT "TotalanSupir_supir_id_fkey";

-- AlterTable
ALTER TABLE "TotalanSupir" ALTER COLUMN "supir_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TotalanSupir" ADD CONSTRAINT "TotalanSupir_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE SET NULL ON UPDATE CASCADE;
