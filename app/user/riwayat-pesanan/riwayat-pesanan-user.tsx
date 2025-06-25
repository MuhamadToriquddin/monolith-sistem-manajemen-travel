"use client"

import {
    ClipboardList,
    PackageIcon,
    UsersIcon
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TabelRiwayatPesananPaket } from "@/components/tabel/user/riwayat-pesanan-page/tabel-riwayat-paket/tabel";
import { TabelRiwayatPesananPenumpang } from "@/components/tabel/user/riwayat-pesanan-page/tabel-riwayat-penumpang/tabel";

export default function RiwayatPesananUser(){  
    return(
        <div>
            <SiteHeader title="Kelola Riwayat Pesanan" icon={<ClipboardList size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="penumpang" >
                <TabsList className="">
                    <TabsTrigger value="penumpang" className="text-xs w-[100px] font-semibold">Penumpang</TabsTrigger>
                    <TabsTrigger value="paket" className="text-xs w-[100px] font-semibold">Paket</TabsTrigger>
                </TabsList>
                <TabsContent value="penumpang">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <UsersIcon/> Riwayat Pesanan Penumpang
                        </CardTitle>
                        <Separator/>
                        <TabelRiwayatPesananPenumpang/>
                    </Card>  
                </TabsContent>
                <TabsContent value="paket">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <PackageIcon/> Riwayat Pesanan Paket
                        </CardTitle>
                        <Separator/>
                        <TabelRiwayatPesananPaket/>
                    </Card>      
                </TabsContent>
                
            </Tabs>     
            </div>
            
        </div>
    )
}