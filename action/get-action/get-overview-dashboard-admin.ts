"use server"
import prisma from "@/lib/helper-function/prisma"

export async function getOverviewDashboardAdmin() {
  const mitra = await prisma.mitra.count()

  const rute = await prisma.rute.count()
  
  const supir = await prisma.supir.count()

  const user = await prisma.user.count()

  return  {
    mitra,
    rute,
    supir,
    user
  }
}