"use server"
import prisma from "@/lib/helper-function/prisma";
import { subDays, format } from "date-fns";

// aksi ambil pesanan mingguan
export async function getPesananMingguan() {
  const today = new Date();

  // Buat array 7 hari terakhir
  const tanggal7Hari = Array.from({ length: 7 }).map((_, i) =>
    format(subDays(today, 6 - i), "yyyy-MM-dd")
  );

  // Ambil data pesanan 7 hari terakhir
  const pesanan = await prisma.pesanan.findMany({
    where: {
      created_at: {
        gte: subDays(today, 6),
      },
    },
    select: {
      created_at: true,
    },
  });

  // Kelompokkan berdasarkan tanggal
  const groupedByDate: Record<string, number> = {};
  for (const item of pesanan) {
    const tgl = format(item.created_at, "yyyy-MM-dd");
    groupedByDate[tgl] = (groupedByDate[tgl] || 0) + 1;
  }

  // Buat hasil akhir dengan memastikan setiap tanggal ada
  const hasil = tanggal7Hari.map((tgl) => ({
    waktu: tgl,
    pesanan: groupedByDate[tgl] || 0,
  }));

  return hasil;
}