"use server"

import prisma from "@/lib/helper-function/prisma";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";


export async function deleteTotalan({totalan_id,kode}:{totalan_id:string,kode:string}) {
    const token = await getToken()
    if(!token){
        return{status:401,message:"Token tidak ada"}
    }
  const payload = verifyToken(token);

  if(payload?.role !== "user"){
      return {status:401,message:"Akses dilarang"} 
  }
  const jenis_totalan = kode
  
  if(jenis_totalan === "mitra"){
    try {
    await prisma.$transaction(async (tx)=>{
    await tx.totalanMitra.delete({
        where:{id:totalan_id},
    })
    // catat log pesanan
    await tx.logTotalan.create({
        data:{
            method:'delete',
            jenis_totalan:jenis_totalan,
            totalan_id:totalan_id,
            status:'berhasil',
            nama_user:payload?.username || "" ,
            deskripsi:`Totalan ${jenis_totalan} dihapus ${totalan_id}`,
            created_at:new Date()
        }
    })
})
return {status:200,message:`Berhasil hapus totalan ${jenis_totalan} ${totalan_id}`}
} catch (error) {
    await prisma.logTotalan.create({
    data:{
        method:'delete',
        jenis_totalan:jenis_totalan,
        totalan_id:totalan_id,
        status:'gagal',
        nama_user:payload?.username || "",
        deskripsi:`Gagal hapus totalan ${jenis_totalan} ${totalan_id}`,
        created_at:new Date()
    }
})
return {status:500,message:`Terjadi kesalahan server saat menyimpan data`}
}
  } else if(jenis_totalan === "supir"){
    try {
    await prisma.$transaction(async (tx)=>{
    await tx.totalanSupir.delete({
        where:{id:totalan_id},
    })
    // catat log pesanan
    await tx.logTotalan.create({
        data:{
            method:'delete',
            jenis_totalan:jenis_totalan,
            totalan_id:totalan_id,
            status:'berhasil',
            nama_user:payload?.username || "" ,
            deskripsi:`Totalan ${jenis_totalan} dihapus ${totalan_id}`,
            created_at:new Date()
        }
    })
})
return {status:200,message:`Berhasil hapus totalan ${jenis_totalan} ${totalan_id}`}
} catch (error) {
    await prisma.logTotalan.create({
    data:{
        method:'delete',
        jenis_totalan:jenis_totalan,
        totalan_id:totalan_id,
        status:'gagal',
        nama_user:payload?.username || "",
        deskripsi:`Gagal hapus totalan ${jenis_totalan} ${totalan_id}`,
        created_at:new Date()
    }
})
return {status:500,message:`Terjadi kesalahan server saat menyimpan data`}
}
  } else {
    return {status:500,message:`Terjadi kesalahan server saat menyimpan data`}
  }
}
