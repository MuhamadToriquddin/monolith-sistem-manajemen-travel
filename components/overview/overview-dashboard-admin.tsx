"use client"
import { SectionCard } from "../reusable/card/section-card"
import {
    CalendarCheck2,
    CalendarX2,
    CalendarClock,
  } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { getOverviewDashboardAdmin } from "@/action/get-action/get-overview-dashboard-admin"

export function OverviewDashboardAdmin(){
    const {data,isLoading} = useQuery({
        queryKey:["overview-dashboard-admin"],
        queryFn:getOverviewDashboardAdmin
    })
    return(
        <>
            {isLoading || !data?(
                <div>...loading</div>
            ):(
                <div className="grid grid-cols-3 gap-4">
                    <SectionCard 
                        description="Mitra"
                        content={String(data.mitra)}
                        footer="Jumlah mitra yang terdaftar"
                        icon={<CalendarCheck2/>}
                    />
                    <SectionCard 
                        description="Rute"
                        content={String(data.rute)}
                        footer="Jumlah rute yang terdaftar"
                        icon={<CalendarX2/>}
                    />
                    <SectionCard 
                        description="Supir"
                        content={String(data.supir)}
                        footer="Jumlah supir yang terdaftar"
                        icon={<CalendarClock/>}
                    />
                    <SectionCard 
                        description="User"
                        content={String(data.user)}
                        footer="Jumlah akun yang terdaftar"
                        icon={<CalendarClock/>}
                    />
                </div>
            )}
        </>
    )
}

