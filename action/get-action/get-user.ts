"use server"

import prisma from "@/lib/helper-function/prisma"

export async function getUser() {
  const res = await prisma.user.findMany()

  const user = res.map((item)=>({
    username:item.username,
    role:item.role,
    created_at: String(item.created_at)
  }))

  return user
}