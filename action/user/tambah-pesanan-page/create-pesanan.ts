"use server"

import prisma from "@/lib/helper-function/prisma";
import { pesananPaketSkemaValidation } from "@/lib/validation/user/tambah-pesanan-page/skema-validation/pesanan-paket-skema-validation";
import { pesananPenumpangSkemaValidation } from "@/lib/validation/user/tambah-pesanan-page/skema-validation/pesanan-penumpang-skema-validation";
import { verifyToken } from "@/lib/helper-function/auth";
import { generateCustomId } from "@/lib/helper-function/generateid";
import { getToken } from "@/lib/helper-function/authcheck";

export async function createPesanan({
  data,
  kode,
}: {
  data: any;
  kode: string;
}) {
  const token = await getToken()
  
  if(!token){
    return{status:401,message:"Token tidak ada"}
  }

  const payload = verifyToken(token);

  if (payload?.role !== "user") {
    return { status: 401, message: "Akses dilarang" };
  }

  if (kode === "pnp") {
    // Validasi input
    const validated = pesananPenumpangSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Buat id
    const firstPart = generateCustomId();
    const idPesanan = `${firstPart}pnp`;

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const penumpang = await tx.pesanan.create({
          data: {
            id: idPesanan,
            tanggal_berangkat: new Date(validated.data.tanggal_berangkat),
            jenis_pesanan: validated.data.jenis_pesanan,
            status: "uncompleted",
            mitra_id: validated.data.mitra_id,
            rute_id: validated.data.rute_id,
            tipe_perjalanan: validated.data.tipe_perjalanan,
            fee_bayar: validated.data.fee_bayar,
            data: validated.data.data,
            jumlah: validated.data.jumlah,
            harga: validated.data.harga,
            potongan_harga: validated.data.potongan_harga,
            total_harga: validated.data.total_harga,
            created_at: new Date(),
          },
        });

        await tx.logPesanan.create({
          data: {
            method: "post",
            jenis_pesanan: "penumpang",
            pesanan_id: penumpang.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data penumpang ${penumpang.id}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data penumpang ${idPesanan}`,
      };
    } catch (error) {
      await prisma.logPesanan.create({
        data: {
          method: "post",
          jenis_pesanan: "penumpang",
          pesanan_id: idPesanan,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data penumpang ${idPesanan}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "pkt") {
    // Validasi input
    const validated = pesananPaketSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    const firstPart = generateCustomId();
    const idPesanan = `${firstPart}pkt`;

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const paket = await tx.pesanan.create({
          data: {
            id: idPesanan,
            tanggal_berangkat: new Date(validated.data.tanggal_berangkat),
            jenis_pesanan: validated.data.jenis_pesanan,
            status: "uncompleted",
            mitra_id: validated.data.mitra_id,
            rute_id: validated.data.rute_id,
            tipe_perjalanan: validated.data.tipe_perjalanan,
            fee_bayar: validated.data.fee_bayar,
            data: validated.data.data,
            jumlah: validated.data.jumlah,
            harga: validated.data.harga,
            potongan_harga: validated.data.potongan_harga,
            total_harga: validated.data.total_harga,
            created_at: new Date(),
          },
        });

        await tx.logPesanan.create({
          data: {
            method: "post",
            jenis_pesanan: "paket",
            pesanan_id: paket.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data paket ${paket.id}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data paket ${idPesanan}`,
      };
    } catch (error) {
      await prisma.logPesanan.create({
        data: {
          method: "post",
          jenis_pesanan: "paket",
          pesanan_id: idPesanan,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data paket ${idPesanan}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else {
    return {
      status: 400,
      message:"Kode tidak valid"
    }
  }
}
