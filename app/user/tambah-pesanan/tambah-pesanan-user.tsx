"use client"

import {
    UserPlus,
    CalendarPlus2,
    PackagePlus,
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import FormPesananPaketTambah from "@/components/form/user/tambah-pesanan-page/tambah-pesanan-paket";
import FormPesananPenumpangTambah from "@/components/form/user/tambah-pesanan-page/tambah-pesanan-penumpang";
import { Separator } from "@/components/ui/separator";

export default function TambahPesananUser(){  
     
    return(
        <div>
            <SiteHeader title="Tambah Pesanan" icon={<CalendarPlus2 size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="penumpang" >
                <TabsList className="">
                    <TabsTrigger value="penumpang" className="text-xs w-[100px] font-semibold">Penumpang</TabsTrigger>
                    <TabsTrigger value="paket" className="text-xs w-[100px] font-semibold">Paket</TabsTrigger>
                </TabsList>
                <TabsContent value="penumpang">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <UserPlus/> Form Tambah Pesanan Penumpang
                        </CardTitle>
                        <Separator/>
                        <FormPesananPenumpangTambah/>
                    </Card>  
                </TabsContent>
                <TabsContent value="paket">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <PackagePlus/> Form Tambah Pesanan Paket
                        </CardTitle>
                        <Separator/>
                        <FormPesananPaketTambah/>
                    </Card>      
                </TabsContent>
            </Tabs>     
            </div>
            
        </div>
    )
}