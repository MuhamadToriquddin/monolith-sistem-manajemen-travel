"use server"
import KelolaLogAdmin from "./kelola-log-admin";
import { cookies } from "next/headers"
import { verifyToken } from "@/lib/helper-function/auth";
import { redirect } from "next/navigation";

export default async function KelolaLogPage(){
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if(!token){
        redirect("/login")
    }

    const payload = verifyToken(token)

    if (payload?.role != "admin"){
        redirect("/login")
    }

    return(
        <KelolaLogAdmin/>
    )
}