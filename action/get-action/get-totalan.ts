"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getTotalanSupir() {
  const res = await prisma.totalanSupir.findMany({
    include:{
        supir:{
            select:{
                nama_supir:true
            }
        }
    }
  })

  const totalan_supir = res.map((item)=>({
    id: item.id,
    supir_id:item.supir_id,
    nama_supir:item.supir?.nama_supir,
    dana_masuk:item.dana_masuk,
    dana_keluar:item.dana_keluar,
    laba_kotor:item.laba_kotor,
    gaji_supir:item.gaji_supir,
    laba_bersih:item.laba_bersih,
    created_at: String(item.created_at)
  }))

  return totalan_supir
}

export async function getTotalanMitra() {
  const res = await prisma.totalanMitra.findMany({
    include:{
      mitra:{
        select:{
          nama_mitra:true
        }
      }
    }
  })

  const totalan_mitra = res.map((item)=>({
    id: item.id,
    mitra_id: item.mitra_id,
    nama_mitra: item.mitra.nama_mitra,
    jenis_bayar: item.jenis_bayar,
    jumlah: item.jumlah,
    created_at: String(item.created_at)
  }))

  return totalan_mitra
}

