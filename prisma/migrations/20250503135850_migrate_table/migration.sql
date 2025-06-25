/*
  Warnings:

  - You are about to drop the `user` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "user";

-- CreateTable
CREATE TABLE "Supir" (
    "id" SERIAL NOT NULL,
    "nama_supir" TEXT NOT NULL,
    "nomor_telp" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Supir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Rute" (
    "id" SERIAL NOT NULL,
    "nama_rute" TEXT NOT NULL,
    "jarak" DOUBLE PRECISION NOT NULL,
    "durasi" TEXT NOT NULL,
    "harga_paket" DOUBLE PRECISION NOT NULL,
    "harga_penumpang" DOUBLE PRECISION NOT NULL,
    "harga_drop" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Rute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mitra" (
    "id" SERIAL NOT NULL,
    "nama_mitra" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "nomor_telp" TEXT NOT NULL,
    "nomor_rekening" TEXT NOT NULL,
    "fee" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Mitra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pesanan" (
    "id" TEXT NOT NULL,
    "tanggal_berangkat" TIMESTAMP(3) NOT NULL,
    "jenis_pesanan" TEXT NOT NULL,
    "mitra_id" INTEGER NOT NULL,
    "rute_id" INTEGER NOT NULL,
    "tipe_perjalanan" TEXT NOT NULL,
    "fee_bayar" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "harga" INTEGER NOT NULL,
    "potongan_harga" INTEGER NOT NULL,
    "total_harga" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pesanan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Handle" (
    "id" SERIAL NOT NULL,
    "pesanan_id" TEXT NOT NULL,
    "fee_bayar" DOUBLE PRECISION NOT NULL,
    "fee_tagih" DOUBLE PRECISION NOT NULL,
    "mitra_id_bayar" INTEGER NOT NULL,
    "mitra_id_tagih" INTEGER NOT NULL,
    "supir_id" INTEGER NOT NULL,
    "total_harga" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Handle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TotalanSupir" (
    "id" TEXT NOT NULL,
    "jenis_totalan" TEXT NOT NULL,
    "supir_id" INTEGER NOT NULL,
    "dana_masuk" JSONB NOT NULL,
    "dana_keluar" JSONB NOT NULL,
    "laba_kotor" INTEGER NOT NULL,
    "gaji_supir" INTEGER NOT NULL,
    "laba_bersih" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TotalanSupir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TotalanMitra" (
    "id" TEXT NOT NULL,
    "mitra_id" INTEGER NOT NULL,
    "jenis_bayar" TEXT NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TotalanMitra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LogMaster" (
    "id" SERIAL NOT NULL,
    "method" TEXT NOT NULL,
    "data_master" TEXT NOT NULL,
    "data_id" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "nama_user" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LogMaster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LogPesanan" (
    "id" SERIAL NOT NULL,
    "method" TEXT NOT NULL,
    "jenis_pesanan" TEXT NOT NULL,
    "pesanan_id" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "nama_user" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LogPesanan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LogTotalan" (
    "id" SERIAL NOT NULL,
    "method" TEXT NOT NULL,
    "jenis_totalan" TEXT NOT NULL,
    "totalan_id" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "nama_user" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LogTotalan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Handle_pesanan_id_key" ON "Handle"("pesanan_id");

-- AddForeignKey
ALTER TABLE "Pesanan" ADD CONSTRAINT "Pesanan_mitra_id_fkey" FOREIGN KEY ("mitra_id") REFERENCES "Mitra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pesanan" ADD CONSTRAINT "Pesanan_rute_id_fkey" FOREIGN KEY ("rute_id") REFERENCES "Rute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_pesanan_id_fkey" FOREIGN KEY ("pesanan_id") REFERENCES "Pesanan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_mitra_id_bayar_fkey" FOREIGN KEY ("mitra_id_bayar") REFERENCES "Mitra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_mitra_id_tagih_fkey" FOREIGN KEY ("mitra_id_tagih") REFERENCES "Mitra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Handle" ADD CONSTRAINT "Handle_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TotalanSupir" ADD CONSTRAINT "TotalanSupir_supir_id_fkey" FOREIGN KEY ("supir_id") REFERENCES "Supir"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TotalanMitra" ADD CONSTRAINT "TotalanMitra_mitra_id_fkey" FOREIGN KEY ("mitra_id") REFERENCES "Mitra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
