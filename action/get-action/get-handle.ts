"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getHandle() {
  const res = await prisma.handle.findMany()

  return res
}