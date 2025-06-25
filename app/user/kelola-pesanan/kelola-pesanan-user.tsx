"use client"

import {
    PackageIcon,
    CalendarCog,
    UsersIcon
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TabelKelolaPesananPaket } from "@/components/tabel/user/kelola-pesanan-page/tabel-kelola-paket/tabel";
import { TabelKelolaPesananPenumpang } from "@/components/tabel/user/kelola-pesanan-page/tabel-kelola-penumpang/tabel";

export default function KelolaPesananUser(){  
    
    return(
        <div>
            <SiteHeader title="Kelola Data Pesanan" icon={<CalendarCog size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="penumpang" >
                <TabsList className="">
                    <TabsTrigger value="penumpang" className="text-xs w-[100px] font-semibold">Penumpang</TabsTrigger>
                    <TabsTrigger value="paket" className="text-xs w-[100px] font-semibold">Paket</TabsTrigger>
                </TabsList>
                <TabsContent value="penumpang">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <UsersIcon/> Kelola Pesanan Penumpang
                        </CardTitle>
                        <Separator/>
                        <TabelKelolaPesananPenumpang/>
                    </Card>  
                </TabsContent>
                <TabsContent value="paket">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <PackageIcon/> Kelola Pesanan Paket
                        </CardTitle>
                        <Separator/>
                        <TabelKelolaPesananPaket/>
                    </Card>      
                </TabsContent>
                
            </Tabs>     
            </div>
            
        </div>
    )
}