"use server"

import prisma from "@/lib/helper-function/prisma";
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";


export async function cancelPesanan({pesanan_id,kode}:{pesanan_id:string,kode:string}) {
    const token = await getToken()
    if(!token){
        return{status:401,message:"Token tidak ada"}
    }
  const payload = verifyToken(token);

  if(payload?.role !== "user"){
      return {status:401,message:"Akses dilarang"} 
  }
  
  // Validasi input
  const jenis_pesanan = kode === "pnp"?"penumpang":kode === "pkt"?"paket":""

  // update status pesanan
  try {
    await prisma.$transaction(async (tx)=>{
        await tx.pesanan.update({
            where:{id:pesanan_id},
            data:{
                status:"canceled"
            }
        })
        // catat log pesanan
        await tx.logPesanan.create({
            data:{
                method:'put',
                jenis_pesanan:jenis_pesanan,
                pesanan_id:pesanan_id,
                status:'berhasil',
                nama_user:payload?.username || "" ,
                deskripsi:`Pesanan dicancel ${pesanan_id}`,
                created_at:new Date()
            }
        })
    })
    
    return {status:200,message:`Berhasil cancel pesanan ${pesanan_id}`} 
   
  } catch (error) {
    await prisma.logPesanan.create({
        data:{
            method:'put',
            jenis_pesanan:jenis_pesanan,
            pesanan_id:pesanan_id,
            status:'gagal',
            nama_user:payload?.username || "",
            deskripsi:`Gagal cancel pesanan ${pesanan_id}`,
            created_at:new Date()
        }
    })
    return {status:500,message:`Terjadi kesalahan server saat menyimpan data`}  
   
  }
  
}
