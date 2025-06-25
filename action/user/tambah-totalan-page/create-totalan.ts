"use server"

import prisma from "@/lib/helper-function/prisma";
import { totalanSupirSkemaValidation } from "@/lib/validation/user/tambah-totalan-page/skema-validation/totalan-supir-skema-validation";
import { totalanMitraSkemaValidation } from "@/lib/validation/user/tambah-totalan-page/skema-validation/totalan-mitra-skema-validation";
import { verifyToken } from "@/lib/helper-function/auth";
import { generateCustomId } from "@/lib/helper-function/generateid";
import { getToken } from "@/lib/helper-function/authcheck";

export async function createTotalan({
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

  if (kode === "mitra") {
    // Validasi input
    const validated = totalanMitraSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    // Buat id
    const firstPart = generateCustomId();
    const idTotalan = `ttl${firstPart}mtr`;

    // Simpan ke database
    try {
      await prisma.$transaction(async (tx) => {
        // catat totalan mitra
        const totalan = await tx.totalanMitra.create({
            data: {
            id:idTotalan,
            mitra_id:validated.data.mitra_id,
            jenis_bayar:validated.data.jenis_bayar,
            jumlah:validated.data.jumlah,
            created_at: new Date(),
            },
        });
        // kalau jenis bayar tambah fee di mitra
        if(totalan.jenis_bayar === "bayar"){
            await tx.mitra.update({
            where:{id:totalan.mitra_id},
            data:{
                fee:{
                increment:totalan.jumlah
                }
            }
            })
        // kalau selain bayar kurangi fee mitra
        } else {
            await tx.mitra.update({
            where:{id:totalan.mitra_id},
            data:{
                fee:{
                decrement:totalan.jumlah
                }
            }
            })
        }
        // catat log totalan
        await tx.logTotalan.create({
            data: {
            method: "post",
            jenis_totalan: "mitra",
            totalan_id: totalan.id,
            status: "berhasil",
            nama_user: payload?.username || "gaada",
            deskripsi: `Berhasil menambah data totalan mitra ${totalan.id}`,
            created_at: new Date(),
            },
        });
        });
    
        return {status:200,message:`Berhasil menambah data totalan mitra ${idTotalan}`}
    } catch (error) {
      await prisma.logTotalan.create({
        data: {
        method: "post",
        jenis_totalan: "mitra",
        totalan_id: idTotalan,
        status: "gagal",
        nama_user: payload?.username || "gaada",
        deskripsi: `Berhasil menambah data totalan mitra ${idTotalan}`,
        created_at: new Date(),
        },
    });

    return {status:500,message:"Terjadi kesalahan server saat menyimpan data"}
    }
  } else if (kode === "supir") {
    // Validasi input
    const validated = totalanSupirSkemaValidation.safeParse(data);
    if (!validated.success) {
      return { status: 400, message: "Data tidak valid" };
    }

    const firstPart = generateCustomId();
    const idTotalan = `ttl${firstPart}spr`;
    const idHandle = validated.data.dana_masuk.map((item)=>Number(item.value))
      // Simpan ke database
      try {
        await prisma.$transaction(async (tx) => {
          const totalan = await tx.totalanSupir.create({
            data: {
              id:idTotalan,
              supir_id:validated.data.supir_id,
              dana_masuk:validated.data.dana_masuk,
              dana_keluar:validated.data.dana_keluar,
              laba_bersih:validated.data.laba_bersih,
              laba_kotor:validated.data.laba_kotor,
              gaji_supir:validated.data.gaji_supir,
              created_at: new Date(),
            },
          });
    
          await tx.handle.updateMany({
            where:{id:{
              in:idHandle
            }},
            data:{
              status:"completed"
            }
          })
    
          await tx.logTotalan.create({
            data: {
              method: "post",
              jenis_totalan: "supir",
              totalan_id: totalan.id,
              status: "berhasil",
              nama_user: payload?.username || "gaada",
              deskripsi: `Berhasil menambah data totalan supir ${totalan.id}`,
              created_at: new Date(),
            },
          });
        });
    
        return {status:200,message:`Berhasil menambah data totalan supir ${idTotalan}`}
      } catch (error) {
        await prisma.logTotalan.create({
            data: {
              method: "post",
              jenis_totalan: "supir",
              totalan_id: idTotalan,
              status: "gagal",
              nama_user: payload?.username || "gaada",
              deskripsi: `Gagal menambah data totalan supir ${idTotalan}`,
              created_at: new Date(),
            },
          });
    
        return {status:500,message:"Terjadi kesalahan server saat menyimpan data"}
      }
  } else {
    return {
      status: 400,
      message:"Kode tidak valid"
    }
  }
}
