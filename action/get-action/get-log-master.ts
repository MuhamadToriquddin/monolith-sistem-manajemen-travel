"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getLogMaster() {
  const res = await prisma.logMaster.findMany()

  return res
}