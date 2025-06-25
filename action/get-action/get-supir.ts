"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getSupir() {
  const res = await prisma.supir.findMany({
    include:{
        _count:{
            select:{
                handles:true
            }
        }
    }
  })

  const supir = res.map((item)=>({
    id: item.id,
    nama_supir: item.nama_supir,
    nomor_telp: item.nomor_telp,
    alamat: item.alamat,
    order_selesai: item._count.handles,
    created_at: String(item.created_at)
  }))

  return supir
}