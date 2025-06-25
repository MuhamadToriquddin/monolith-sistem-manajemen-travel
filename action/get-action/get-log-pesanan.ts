"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getLogPesanan() {
  const res = await prisma.logPesanan.findMany()

  return res
}