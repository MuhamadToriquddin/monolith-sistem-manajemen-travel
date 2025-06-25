"use client"

import { LiaUsersCogSolid } from "react-icons/lia";
import {
    Route,
    FileCog
  } from "lucide-react"
import { LiaUserCogSolid } from "react-icons/lia";
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TabelLogMaster } from "@/components/tabel/admin/kelola-log/tabel-log-master/tabel";
import { TabelLogPesanan } from "@/components/tabel/admin/kelola-log/tabel-log-pesanan/tabel";
import { TabelLogTotalan } from "@/components/tabel/admin/kelola-log/tabel-log-totalan/tabel";


export default function KelolaLogAdmin(){  
    
    return(
        <div>
            <SiteHeader title="Kelola Data Master" icon={<FileCog size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="pesanan" >
                <TabsList className="">
                    <TabsTrigger value="pesanan" className="text-xs w-[100px] font-semibold">Log Pesanan</TabsTrigger>
                    <TabsTrigger value="master" className="text-xs w-[100px] font-semibold">Log Master</TabsTrigger>
                    <TabsTrigger value="totalan" className="text-xs w-[100px] font-semibold">Log Totalan</TabsTrigger>
                    
                </TabsList>
                <TabsContent value="pesanan">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <LiaUserCogSolid size={25}/> Kelola Log Pesanan
                        </CardTitle>
                        <Separator/>
                        <TabelLogPesanan/>
                    </Card>  
                </TabsContent>
                <TabsContent value="master">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <LiaUsersCogSolid size={25}/> Kelola Log Master
                        </CardTitle>
                        <Separator/>
                        <TabelLogMaster/>
                    </Card>      
                </TabsContent>
                <TabsContent value="totalan">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <Route/> Kelola Log Totalan
                        </CardTitle>
                        <Separator/>
                        <TabelLogTotalan/>
                    </Card>      
                </TabsContent>
                
            </Tabs>     
            </div>
            
        </div>
    )
}