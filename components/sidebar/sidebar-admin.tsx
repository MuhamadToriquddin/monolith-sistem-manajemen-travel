"use client"

import * as React from "react"
import { Card } from "../ui/card"
import Image from "next/image"
import {
  LayoutDashboardIcon,
  BookOpenCheck,
  PrinterIcon,
  FileCog,
  FilePlus2
} from "lucide-react"
import { NavItems } from "./nav-items"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { getInfo } from "@/action/get-action/get-info"
import { useEffect } from "react"
import { useState } from "react"

const data = {
  navDashboard:[
    {
      name: "Dashboard",
      url: "/admin/dashboard",
      icon: LayoutDashboardIcon,
    },
  ],
  navMaster: [
    {
      name: "Tambah Master",
      url: "/admin/tambah-master",
      icon: FilePlus2
    },
    {
      name: "Kelola Master",
      url: "/admin/kelola-master",
      icon: FileCog
    }
  ],
  navLog: [
    {
      name: "Kelola Log",
      url: "/admin/kelola-log",
      icon: BookOpenCheck,
    }
  ],
  navLaporan: [
    {
      name: "Cetak Laporan",
      url: "/user/cetak-laporan",
      icon: PrinterIcon,
    },
  ],
}

export function AppSidebarAdmin({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const [name,setName] = useState<string>("")
    const [role,setRole] = useState<string>("")
    
    useEffect(()=>{
      const getToken = async()=>{
        const payload = await getInfo()
        if(!payload) return
        setName(payload.username)
        setRole(payload.role)
      }
      getToken()
    },[])
    
  return (
    <Sidebar collapsible="offcanvas" {...props} className="">
      <SidebarHeader>
        <div className="w-full  h-[60px] flex items-center justify-between mx-5 my-3">
          <Image src={"/logo.png"} alt="Logo" width={200} height={100}></Image>
        </div>
        <Card className="p-2 w-full h-auto">
            <div className="flex justify-between px-2">
                <div>
                    <p className="text-xs">username :</p>
                    <p className="text-sm">{name}</p>
                </div>
                <div>
                    <p className="text-xs">role :</p>
                    <p className="text-xs text-blue-500">{role}</p>
                </div>
            </div>
        </Card>
      </SidebarHeader>
      <SidebarContent className="mt-2">
        <NavItems items={data.navDashboard} />
        <NavItems items={data.navMaster} title="Data Master" />
        <NavItems items={data.navLog} title="Data Log" />
      </SidebarContent>
    </Sidebar>
  )
}
