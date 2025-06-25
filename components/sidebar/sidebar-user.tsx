"use client"

import * as React from "react"
import { Card } from "../ui/card"
import {
  LayoutDashboardIcon,
  CalendarPlus2,
  CalendarCog,
  ClipboardList,
  PrinterIcon,
  BookOpenCheck,
  Calculator
} from "lucide-react"
import Image from "next/image"
import { NavItems } from "./nav-items"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { useState } from "react"
import { useEffect } from "react"
import { getInfo } from "@/action/get-action/get-info"

const data = {
  navDashboard:[
    {
      name: "Dashboard",
      url: "/user/dashboard",
      icon: LayoutDashboardIcon,
    },
  ],
  navPesanan: [
    {
      name: "Tambah Pesanan",
      url: "/user/tambah-pesanan",
      icon: CalendarPlus2
    },
    {
      name: "Kelola Pesanan",
      url: "/user/kelola-pesanan",
      icon: CalendarCog
    },
    {
      name: "Riwayat Pesanan",
      url: "/user/riwayat-pesanan",
      icon: ClipboardList
    }
  ],
  navTotalan: [
    {
      name: "Tambah Totalan",
      url: "/user/tambah-totalan",
      icon: Calculator,
    },
    {
      name: "Riwayat Totalan",
      url: "/user/riwayat-totalan",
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

export function AppSidebarUser({ ...props }: React.ComponentProps<typeof Sidebar>) {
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
      <SidebarContent>
        <NavItems items={data.navDashboard} />
        <NavItems items={data.navPesanan} title="Data Pesanan" />
        <NavItems items={data.navTotalan} title="Data Totalan" />
      </SidebarContent>
    </Sidebar>
  )
}
