"use server"
import prisma from "@/lib/helper-function/prisma"

export async function getDetailPesanan() {
  const selesai = await prisma.pesanan.count({
    where:{
        status:"completed"
    }
  })

  const batal = await prisma.pesanan.count({
    where:{
        status:"canceled"
    }
  })
  
  const menunggu = await prisma.pesanan.count({
    where:{
        status:"uncompleted"
    }
  })

  return  {
    selesai,
    batal,
    menunggu
  }
}