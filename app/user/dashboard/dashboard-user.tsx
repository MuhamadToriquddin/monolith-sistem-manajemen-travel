"use client"

import {
    UsersIcon,
    PackageIcon
  } from "lucide-react"
import { Card,CardHeader } from "@/components/ui/card"
import ChartPesananSemingguTerakhir from "@/components/chart/chart-pesanan-seminggu-terakhir"
import { OverviewDashboardUser } from "@/components/overview/overview-dashboard-user"
import { TabelDashboardPesananPaket } from "@/components/tabel/user/dashboard-page/tabel-dashboard-paket/tabel"
import { TabelDashboardPesananPenumpang } from "@/components/tabel/user/dashboard-page/tabel-dashboard-penumpang/tabel"

export function DashboardUser(){
    return(
        <>
            <OverviewDashboardUser/>
            <div className="grid grid-cols-2 pt-4 gap-4">
                <Card className=" h-[300px]">
                    <CardHeader className="text-sm">Pesanan 7 hari terakhir</CardHeader>
                    <ChartPesananSemingguTerakhir/>
                </Card>
                <Card className="gap-0 h-auto">
                    <div className="flex gap-2 w-full items-center px-6 "><UsersIcon size={20}/><p className="text-sm">Pesanan penumpang menunggu</p>  </div>
                    <TabelDashboardPesananPenumpang/>
                    <div className="flex gap-2 w-full items-center px-6 pt-6 "><PackageIcon size={20}/><p className="text-sm">Pesanan paket menunggu</p>  </div>
                    <TabelDashboardPesananPaket/>
                </Card>
            </div>
        </>
    )
}

