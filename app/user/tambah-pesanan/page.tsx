"use server"
import TambahPesananUser from "./tambah-pesanan-user";
import { cookies } from "next/headers"
import { verifyToken } from "@/lib/helper-function/auth";
import { redirect } from "next/navigation";

export default async function TambahPesananPage(){
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if(!token){
        redirect("/login")
    }

    const payload = verifyToken(token)

    if (payload?.role != "user"){
        redirect("/login")
    }

    return(
        <TambahPesananUser/>
    )
}