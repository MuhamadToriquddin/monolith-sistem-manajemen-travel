"use server"

import prisma from "@/lib/helper-function/prisma";
import { userSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/user-skema-validation";
import { mitraSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/mitra-skema-validation";
import { ruteSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/rute-skema-validation";
import { supirSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/supir-skema-validation";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";

export async function createMaster({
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

  if (payload?.role !== "admin") {
    return { status: 401, message: "Akses dilarang" };
  }

  if (kode === "mitra") {
    // Validasi input
    const validated = mitraSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const mitra = await tx.mitra.create({
          data: {
            nama_mitra:validated.data.nama_mitra,
            nomor_telp:validated.data.nomor_telp,
            alamat:validated.data.alamat,
            nomor_rekening:validated.data.nomor_rekening,
            fee:0,
            created_at: new Date(),
          },
        });

        await tx.logMaster.create({
          data: {
            method: "post",
            data_master: "mitra",
            data_id: mitra.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data mitra ${mitra.nama_mitra}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data mitra ${validated.data.nama_mitra}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "post",
          data_master: "mitra",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data mitra ${validated.data.nama_mitra}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "rute") {
    // Validasi input
    const validated = ruteSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const rute = await tx.rute.create({
          data: {
            nama_rute:`${validated.data.asal} - ${validated.data.tujuan}`,
            durasi:validated.data.durasi,
            jarak:validated.data.jarak,
            harga_drop:validated.data.harga_drop,
            harga_paket:validated.data.harga_paket,
            harga_penumpang:validated.data.harga_penumpang,
            created_at: new Date(),
          },
        });

        await tx.logMaster.create({
          data: {
            method: "post",
            data_master: "rute",
            data_id: rute.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "post",
          data_master: "rute",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "supir") {
    // Validasi input
    const validated = supirSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const supir = await tx.supir.create({
          data: {
            nama_supir:validated.data.nama_supir,
            nomor_telp:validated.data.nomor_telp,
            alamat:validated.data.alamat,
            created_at: new Date(),
          },
        });

        await tx.logMaster.create({
          data: {
            method: "post",
            data_master: "supir",
            data_id: supir.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data supir ${supir.nama_supir}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data supir ${validated.data.nama_supir}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "post",
          data_master: "supir",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data supir ${validated.data.nama_supir}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "user") {
    // Validasi input
    const validated = userSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            username:validated.data.username,
            password:validated.data.password,
            role:validated.data.role,
            created_at: new Date(),
          },
        });

        await tx.logMaster.create({
          data: {
            method: "post",
            data_master: "user",
            data_id: 0,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menambah data user ${user.username}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menambah data user ${validated.data.username}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "post",
          data_master: "user",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menambah data user ${validated.data.username}`,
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
