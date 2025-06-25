"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getLogTotalan() {
  const res = await prisma.logTotalan.findMany()

  return res
}