"use server"

import prisma from "@/lib/helper-function/prisma";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";

interface deleteMasterProps{
    master_id?:number,
    username?:string,
    kode:string
}

export async function deleteMaster({
  master_id,
  username,
  kode,
}: deleteMasterProps) {
  const token = await getToken()
  
  if(!token){
    return{status:401,message:"Token tidak ada"}
  }

  const payload = verifyToken(token);

  if (payload?.role !== "admin") {
    return { status: 401, message: "Akses dilarang" };
  }

  if (kode === "mitra") {
    let nama_mitra = ""
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const mitra = await tx.mitra.delete({
            where:{
                id:master_id
            }
        });
        

        await tx.logMaster.create({
          data: {
            method: "delete",
            data_master: "mitra",
            data_id: mitra.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menghapus data mitra ${mitra.nama_mitra}`,
            created_at: new Date(),
          },
        });
        nama_mitra = mitra.nama_mitra
      });

      return {
        status: 200,
        message: `Berhasil menghapus data mitra ${nama_mitra}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "delete",
          data_master: "mitra",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal mengubah data mitra ${nama_mitra}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "rute") {
    let nama_rute = ""
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const rute = await tx.rute.delete({
            where:{
                id:master_id
            }
        });

        await tx.logMaster.create({
          data: {
            method: "delete",
            data_master: "rute",
            data_id: rute.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menghapus data rute ${rute.nama_rute}`,
            created_at: new Date(),
          },
        });
      });

      return {
        status: 200,
        message: `Berhasil menghapus data rute ${nama_rute}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "delete",
          data_master: "rute",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menghapus data rute ${nama_rute}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "supir") {
    let nama_supir = ""
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const supir = await tx.supir.delete({
            where:{
                id:master_id
            }
        });

        await tx.logMaster.create({
          data: {
            method: "delete",
            data_master: "supir",
            data_id: supir.id,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menghapus data supir ${supir.nama_supir}`,
            created_at: new Date(),
          },
        });
        nama_supir = supir.nama_supir
      });

      return {
        status: 200,
        message: `Berhasil menghapus data supir ${nama_supir}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "delete",
          data_master: "supir",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menghapus data supir ${nama_supir}`,
          created_at: new Date(),
        },
      });

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "user") {
    let username = ""
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const user = await tx.user.delete({
            where:{
                username:username
            }
        });

        await tx.logMaster.create({
          data: {
            method: "delete",
            data_master: "user",
            data_id: 0,
            status: "berhasil",
            nama_user: payload?.username || "",
            deskripsi: `Berhasil menghapus data user ${user.username}`,
            created_at: new Date(),
          },
        });
        username = user.username
      });

      return {
        status: 200,
        message: `Berhasil menghapus data user ${username}`,
      };
    } catch (error) {
      await prisma.logMaster.create({
        data: {
          method: "delete",
          data_master: "user",
          data_id: 0,
          status: "gagal",
          nama_user: payload?.username || "",
          deskripsi: `Gagal menghapus data user ${username}`,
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
