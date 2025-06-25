"use client"

import { LiaUsersCogSolid } from "react-icons/lia";
import {
    Route,
    FileCog
  } from "lucide-react"
import { LiaUserCogSolid } from "react-icons/lia";
import { RiAccountPinCircleLine } from "react-icons/ri";
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TabelSectionMitra } from "@/components/tabel/admin/kelola-master-page/tabel-section-mitra/tabel";
import { TabelSectionRute } from "@/components/tabel/admin/kelola-master-page/tabel-section-rute/tabel";
import { TabelSectionSupir } from "@/components/tabel/admin/kelola-master-page/tabel-section-supir/tabel";
import { TabelSectionUser } from "@/components/tabel/admin/kelola-master-page/tabel-section-user/tabel";

export default function KelolaMasterAdmin(){  
    
    return(
        <div>
            <SiteHeader title="Kelola Data Master" icon={<FileCog size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="supir" >
                <TabsList className="">
                    <TabsTrigger value="supir" className="text-xs w-[100px] font-semibold">Supir</TabsTrigger>
                    <TabsTrigger value="mitra" className="text-xs w-[100px] font-semibold">Mitra</TabsTrigger>
                    <TabsTrigger value="rute" className="text-xs w-[100px] font-semibold">Rute</TabsTrigger>
                    <TabsTrigger value="user" className="text-xs w-[100px] font-semibold">User</TabsTrigger>
                </TabsList>
                <TabsContent value="supir">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <LiaUserCogSolid size={25}/> Kelola Data Supir
                        </CardTitle>
                        <Separator/>
                        <TabelSectionSupir/>
                    </Card>  
                </TabsContent>
                <TabsContent value="mitra">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <LiaUsersCogSolid size={25}/> Kelola Data Mitra
                        </CardTitle>
                        <Separator/>
                        <TabelSectionMitra/>
                    </Card>      
                </TabsContent>
                <TabsContent value="rute">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <Route/> Kelola Data Rute
                        </CardTitle>
                        <Separator/>
                        <TabelSectionRute/>
                    </Card>      
                </TabsContent>
                <TabsContent value="user">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <RiAccountPinCircleLine size={25}/> Kelola Data User
                        </CardTitle>
                        <Separator/>
                        <TabelSectionUser/>
                    </Card>  
                </TabsContent>
            </Tabs>     
            </div>
            
        </div>
    )
}