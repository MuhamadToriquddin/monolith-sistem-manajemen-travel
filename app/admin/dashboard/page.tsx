"use server"
import {
    LayoutDashboardIcon,
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { verifyToken } from "@/lib/helper-function/auth"
import { DashboardAdmin } from "./dashboard-admin"

export default async function DashboardUserPage(){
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
        <div>
            <SiteHeader title="Dashboard" icon={<LayoutDashboardIcon size={20}/>} />
            <div className="p-5">
                <DashboardAdmin/>
            </div>
        </div>
    )
}