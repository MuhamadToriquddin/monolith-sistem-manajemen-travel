"use client"

import {
    BookOpenCheck
  } from "lucide-react"
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { BiTrip } from "react-icons/bi";
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TabelRiwayatTotalanMitra } from "@/components/tabel/user/riwayat-totalan-page/tabel-riwayat-ttl-mitra/tabel";
import { TabelRiwayatTotalanSupir } from "@/components/tabel/user/riwayat-totalan-page/tabel-riwayat-ttl-supir/tabel";

export default function KelolaTotalanSupirUser(){  

    return(
        <div>
            <SiteHeader title="Riwayat Totalan" icon={<BookOpenCheck size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="supir" >
                <TabsList className="">
                    <TabsTrigger value="supir" className="text-xs w-[100px] font-semibold">Totalan Supir</TabsTrigger>
                    <TabsTrigger value="mitra" className="text-xs w-[100px] font-semibold">Totalan Mitra</TabsTrigger>
                </TabsList>
                <TabsContent value="supir">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <BiTrip size={25}/> Riwayat Totalan Supir
                        </CardTitle>
                        <Separator/>
                        <TabelRiwayatTotalanSupir/>
                    </Card>  
                </TabsContent>
                <TabsContent value="mitra">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <FaMoneyBillTransfer size={25}/> Riwayat Totalan Mitra
                        </CardTitle>
                        <Separator/>
                        <TabelRiwayatTotalanMitra/>
                    </Card>      
                </TabsContent>
                
            </Tabs>     
            </div>
            
        </div>
    )
}