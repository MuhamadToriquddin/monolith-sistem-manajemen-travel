-- DropForeignKey
ALTER TABLE "Handle" DROP CONSTRAINT "Handle_mitra_id_bayar_fkey";

-- DropForeignKey
ALTER TABLE "Handle" DROP CONSTRAINT "Handle_mitra_id_tagih_fkey";

-- DropForeignKey
ALTER TABLE "Handle" DROP CONSTRAINT "Handle_pesanan_id_fkey";

-- DropForeignKey
ALTER TABLE "Handle" DROP CONSTRAINT "Handle_supir_id_fkey";

-- DropForeignKey
ALTER TABLE "Pesanan" DROP CONSTRAINT "Pesanan_mitra_id_fkey";

-- DropForeignKey
ALTER TABLE "Pesanan" DROP CONSTRAINT "Pesanan_rute_id_fkey";

-- DropForeignKey
ALTER TABLE "TotalanMitra" DROP CONSTRAINT "TotalanMitra_mitra_id_fkey";

-- DropForeignKey
ALTER TABLE "TotalanSupir" DROP CONSTRAINT "TotalanSupir_supir_id_fkey";

-- AddForeignKey
ALTER TABLE "Pesanan" ADD CONSTRAINT "Pesanan_mitra_id_fkey" FOREIGN KEY ("mitra_id") REFERENCES "Mitra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pesanan" ADD CONSTRAINT "Pesanan_rute_id_fkey" FOREIGN KEY ("rute_id") REFERENCES "Rute"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_pesanan_id_fkey" FOREIGN KEY ("pesanan_id") REFERENCES "Pesanan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_mitra_id_bayar_fkey" FOREIGN KEY ("mitra_id_bayar") REFERENCES "Mitra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_mitra_id_tagih_fkey" FOREIGN KEY ("mitra_id_tagih") REFERENCES "Mitra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TotalanSupir" ADD CONSTRAINT "TotalanSupir_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TotalanMitra" ADD CONSTRAINT "TotalanMitra_mitra_id_fkey" FOREIGN KEY ("mitra_id") REFERENCES "Mitra"("id") ON DELETE CASCADE ON UPDATE CASCADE;
