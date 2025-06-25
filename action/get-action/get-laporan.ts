import prisma from "@/lib/helper-function/prisma"
import { subDays, startOfDay, endOfDay } from "date-fns"

interface laporanInput {
  tipe: string
  rentang: number
}

export async function getLaporan({ tipe, rentang }: laporanInput) {
  const today = new Date()
  const tanggal_awal = startOfDay(subDays(today, rentang - 1))
  const tanggal_akhir = endOfDay(today)

  if (tipe === "pesanan") {
    const res = await prisma.pesanan.findMany({
      where: {
        created_at: {
          gte: tanggal_awal,
          lte: tanggal_akhir,
        },
        NOT: {
          status: "uncompleted",
        },
      },
      include: {
        rute: {
          select: {
            nama_rute: true,
          },
        },
        mitra: {
          select: {
            nama_mitra: true,
          },
        },
      },
    })

    const data = res.map((item) => ({
      id: item.id,
      tanggal_berangkat: String(item.tanggal_berangkat),
      nama_rute: item.rute.nama_rute,
      nama_mitra: item.mitra.nama_mitra,
      fee: item.fee_bayar,
      status: item.status,
      jenis_pesanan: item.jenis_pesanan,
      total_harga: item.total_harga,
      created_at: String(item.created_at),
    }))
    return data
  } else if (tipe === "ttlmitra") {
    const res = await prisma.totalanMitra.findMany({
      where: {
        created_at: {
          gte: tanggal_awal,
          lte: tanggal_akhir,
        },
      },
      include: {
        mitra: {
          select: {
            nama_mitra: true,
          },
        },
      },
    })

    const data = res.map((item) => ({
      id: item.id,
      nama_mitra: item.mitra.nama_mitra,
      jenis_bayar: item.jenis_bayar,
      jumlah: item.jumlah,
      created_at: String(item.created_at),
    }))
    return data
  } else if (tipe === "ttlsupir") {
    const res = await prisma.totalanSupir.findMany({
      where: {
        created_at: {
          gte: tanggal_awal,
          lte: tanggal_akhir,
        },
      },
      include: {
        supir: {
          select: {
            nama_supir: true,
          },
        },
      },
    })

    const totalan_supir = res.map((item) => ({
      id: item.id,
      nama_supir: item.supir?.nama_supir,
      laba_kotor: item.laba_kotor,
      gaji_supir: item.gaji_supir,
      laba_bersih: item.laba_bersih,
      created_at: String(item.created_at),
    }))

    return totalan_supir
  } else {
    return { status: 400 }
  }
}
