"use client"

import {
    FilePlus2,
    BookOpenCheck,
    CalendarPlus2
  } from "lucide-react"
import { Card } from "@/components/ui/card"
import { TabelDashboardLogMaster } from "@/components/tabel/admin/dashboard-page/tabel-dashboard-log-master/tabel"
import { TabelDashboardLogPesanan } from "@/components/tabel/admin/dashboard-page/tabel-dashboard-log-pesanan/tabel"
import { TabelDashboardLogTotalan } from "@/components/tabel/admin/dashboard-page/tabel-dashboard-log-totalan/tabel"
import { OverviewDashboardAdmin } from "@/components/overview/overview-dashboard-admin"

export function DashboardAdmin(){
    return(
        <>
            <OverviewDashboardAdmin/>
            <Card className="mt-5 gap-0 h-auto">
                <div className="flex gap-2 w-full items-center px-6 "><CalendarPlus2 size={20}/><p className="text-sm">Log pesanan terbaru</p>  </div>
                <TabelDashboardLogPesanan/>
                <div className="flex gap-2 w-full items-center px-6 pt-6 "><FilePlus2 size={20}/><p className="text-sm">Log master terbaru</p>  </div>
                <TabelDashboardLogMaster/>
                <div className="flex gap-2 w-full items-center px-6 pt-6 "><BookOpenCheck size={20}/><p className="text-sm">Log totalan terbaru</p>  </div>
                <TabelDashboardLogTotalan/>
            </Card>
            
        </>
    )
}

