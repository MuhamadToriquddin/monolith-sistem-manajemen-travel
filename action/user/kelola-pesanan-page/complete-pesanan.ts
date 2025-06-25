"use server"

import prisma from "@/lib/helper-function/prisma";
import { verifyToken } from "@/lib/helper-function/auth";
import { completeSkemaValidation } from "@/lib/validation/user/kelola-pesanan-page/skema-validation/complete-skema-validation";
import { getToken } from "@/lib/helper-function/authcheck";

export async function completePesanan({data,kode}:{data:any,kode:string}) {
    // ambil token
  const token = await getToken()

  if(!token){
    return{status:401,message:"Token tidak ada"}
  }
  // decode token
  const payload = verifyToken(token);

  // validasi role
  if(payload?.role !== "user"){
      return {status:401,message: "Akses dilarang"}
  }
  
  // Validasi input
  const validated = completeSkemaValidation.safeParse(data)
    if (!validated.success) {
    return {status:400,message: "Data tidak valid"} 
  }
  const jenis_pesanan = kode === "pnp"?"penumpang":kode === "pkt"?"paket":""
  
  // Simpan ke database
  try {
    await prisma.$transaction(async (tx)=>{
        // catat data handle
        const handle = await tx.handle.create({
            data: {
              pesanan_id:validated.data.pesanan_id,
              fee_bayar:validated.data.fee_bayar,
              fee_tagih:validated.data.fee_tagih,
              mitra_id_bayar:validated.data.mitra_id_bayar,
              mitra_id_tagih:validated.data.mitra_id_tagih,
              supir_id:validated.data.supir_id,
              total_harga:validated.data.total_harga,
              status:"uncompleted",
              created_at:new Date()
            },
          });
        // ubah status pesanan ke completed
        await tx.pesanan.update({
          where:{id:handle.pesanan_id},
          data:{
            status:"completed"
          }
        })

        // kurangi fee berdasarkan jumlah fee bayar
        await tx.mitra.update({
          where:{id:handle.mitra_id_bayar},
          data:{
            fee:{
              decrement:handle.fee_bayar
            }
          }
        })
        // tambahkan fee berdasarkan jumlah fee tagih
        await tx.mitra.update({
          where:{id:handle.mitra_id_tagih},
          data:{
            fee:{
              increment:handle.fee_tagih
            }
          }
        })

        // catat log pesanan baru
        await tx.logPesanan.create({
            data:{
                method:'put',
                jenis_pesanan:jenis_pesanan,
                pesanan_id:handle.pesanan_id,
                status:'berhasil',
                nama_user:payload?.username || "" ,
                deskripsi:`Berhasil completed pesanan ${handle.pesanan_id}`,
                created_at:new Date()
            }
        })
    })
    
    return {status:200,message: `Berhasil completed pesanan ${validated.data?.pesanan_id}`}
    
  } catch (error) {
    await prisma.logPesanan.create({
        data:{
            method:'put',
            jenis_pesanan:jenis_pesanan,
            pesanan_id:validated.data.pesanan_id,
            status:'gagal',
            nama_user:payload?.username || "",
            deskripsi:`Gagal completed pesanan ${validated.data.pesanan_id}`,
            created_at:new Date()
        }
    })
    return {status:500,message:`Terjadi kesalahan server saat menyimpan data`}
    
  }
  
}
