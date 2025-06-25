"use server"

import prisma from "@/lib/helper-function/prisma";
import { editMitraSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/edit-mitra-skema-validation";
import { editSupirSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/supir-skema-validation";
import { editRuteSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/rute-skema-validation";
import { userSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/user-skema-validation";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";

export async function editMaster({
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
    const validated = editMitraSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const mitra = await tx.mitra.update({
            where:{
                id:validated.data.id
            },
          data: {
            nama_mitra:validated.data.nama_mitra,
            nomor_telp:validated.data.nomor_telp,
            alamat:validated.data.alamat,
            nomor_rekening:validated.data.nomor_rekening,
          },
        });

        await tx.logMaster.create({
          data: {
            method: "put",
            data_master: "mitra",
            data_id: mitra.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil mengubah data mitra ${mitra.nama_mitra}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil mengubah data mitra ${validated.data.nama_mitra}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "put",
          data_master: "mitra",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal mengubah data mitra ${validated.data.nama_mitra}`,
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
    const validated = editRuteSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const rute = await tx.rute.update({
            where:{
                id:validated.data.id
            },
          data: {
            nama_rute:`${validated.data.asal} - ${validated.data.tujuan}`,
            durasi:validated.data.durasi,
            jarak:validated.data.jarak,
            harga_drop:validated.data.harga_drop,
            harga_paket:validated.data.harga_paket,
            harga_penumpang:validated.data.harga_penumpang,
          },
        });

        await tx.logMaster.create({
          data: {
            method: "put",
            data_master: "rute",
            data_id: rute.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil mengubah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil mengubah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "put",
          data_master: "rute",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal mengubah data rute ${validated.data.asal} - ${validated.data.tujuan}`,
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
    const validated = editSupirSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const supir = await tx.supir.update({
            where:{
                id:validated.data.id
            },
          data: {
            nama_supir:validated.data.nama_supir,
            nomor_telp:validated.data.nomor_telp,
            alamat:validated.data.alamat,
          },
        });

        await tx.logMaster.create({
          data: {
            method: "put",
            data_master: "supir",
            data_id: supir.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil mengubah data supir ${supir.nama_supir}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil mengubah data supir ${validated.data.nama_supir}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "put",
          data_master: "supir",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal mengubah data supir ${validated.data.nama_supir}`,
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
        const user = await tx.user.update({
            where:{
                username:validated.data.username
            },
          data: {
            username:validated.data.username,
            password:validated.data.password,
            role:validated.data.role,
          },
        });

        await tx.logMaster.create({
          data: {
            method: "put",
            data_master: "user",
            data_id: 0,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil mengubah data user ${user.username}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil mengubah data user ${validated.data.username}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "post",
          data_master: "user",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal mengubah data user ${validated.data.username}`,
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
