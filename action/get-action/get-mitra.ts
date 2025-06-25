"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getMitra() {
  const res = await prisma.mitra.findMany()

  const mitra = res.map((item)=>({
    id: item.id,
    nama_mitra: item.nama_mitra,
    nomor_telp: item.nomor_telp,
    alamat: item.alamat,
    nomor_rekening: item.nomor_rekening,
    fee: item.fee,
    created_at: String(item.created_at)
  }))

  return mitra
}