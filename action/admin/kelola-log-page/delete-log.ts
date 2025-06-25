"use server"

import prisma from "@/lib/helper-function/prisma";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";

interface deleteLogProps{
    log_id:number,
    kode:string
}

export async function deleteLog({
  log_id,
  kode,
}: deleteLogProps) {
  const token = await getToken()
  
  if(!token){
    return{status:401,message:"Token tidak ada"}
  }

  const payload = verifyToken(token);

  if (payload?.role !== "admin") {
    return { status: 401, message: "Akses dilarang" };
  }

  if (kode === "logpesanan") {
    
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const mitra = await tx.logPesanan.delete({
            where:{
                id:log_id
            }
        });
        
      });

      return {
        status: 200,
        message: `Berhasil menghapus data log `,
      };
    } catch (error) {

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "logmaster") {
    
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const rute = await tx.logMaster.delete({
            where:{
                id:log_id
            }
        });

      });

      return {
        status: 200,
        message: `Berhasil menghapus data log `,
      };
    } catch (error) {
      

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  } else if (kode === "logtotalan") {
    
    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        const supir = await tx.logTotalan.delete({
            where:{
                id:log_id
            }
        });

      });

      return {
        status: 200,
        message: `Berhasil menghapus data log`,
      };
    } catch (error) {

      return {
        status: 500,
        message: `Terjadi kesalahan server saat menyimpan data`,
      };
    }
  }  else {
    return {
      status: 400,
      message:"Kode tidak valid"
    }
  }
}
