"use server"
import { verifyToken } from "@/lib/helper-function/auth";
import { getToken } from "@/lib/helper-function/authcheck";

export async function getInfo(){
    const token = await getToken()
    if(!token) return
    const result = verifyToken(token)
    if(!result) return
    return result
}