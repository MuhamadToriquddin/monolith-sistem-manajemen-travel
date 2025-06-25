"use client"
import { SectionCard } from "../reusable/card/section-card"
import {
    CalendarCheck2,
    CalendarX2,
    CalendarClock,
  } from "lucide-react"
import { getDetailPesanan } from "@/action/user/dashboard-page/get-detail-pesanan"
import { useQuery } from "@tanstack/react-query"

export function OverviewDashboardUser(){
    const {data,isLoading} = useQuery({
        queryKey:["detail-pesanan"],
        queryFn:getDetailPesanan
    })
    return(
        <>
            {isLoading || !data?(
                <div>...loading</div>
            ):(
                <div className="grid grid-cols-3 gap-4">
                    <SectionCard 
                        description="Pesanan Selesai"
                        content={String(data.selesai)}
                        footer="Jumlah pesanan yang diselesaikan keseluruhan"
                        icon={<CalendarCheck2/>}
                    />
                    <SectionCard
                        description="Pesanan Batal"
                        content={String(data.batal)}
                        footer="Jumlah pesanan yang dibatalkan keseluruhan"
                        icon={<CalendarX2/>}
                    />
                    <SectionCard
                        description="Pesanan Menunggu"
                        content={String(data.menunggu)}
                        footer="Jumlah pesanan yang belum selesai keseluruhan"
                        icon={<CalendarClock/>}
                    />
                </div>
            )}
        </>
    )
}

