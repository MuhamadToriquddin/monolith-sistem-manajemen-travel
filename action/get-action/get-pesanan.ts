"use server"
import prisma from "@/lib/helper-function/prisma"

export async function getPesanan() {
  const res = await prisma.pesanan.findMany({
    include:{
      mitra:{
        select:{
          nama_mitra:true
        }
      },
      rute:{
        select:{
          nama_rute:true
        }
      }
    }
  })

  return res
}