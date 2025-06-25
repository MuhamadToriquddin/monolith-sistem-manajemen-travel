"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getRute() {
  const res = await prisma.rute.findMany()

  const rute = res.map((item)=>({
    id: item.id,
    nama_rute:item.nama_rute,
    jarak: item.jarak,
    durasi: item.durasi,
    harga_paket: item.harga_paket,
    harga_penumpang: item.harga_penumpang,
    harga_drop: item.harga_drop,
    created_at: String(item.created_at)
  }))

  return rute
}
