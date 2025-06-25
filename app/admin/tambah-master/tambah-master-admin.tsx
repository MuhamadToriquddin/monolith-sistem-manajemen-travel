"use client"

import { LiaUserCogSolid } from "react-icons/lia";
import { RiAccountPinCircleLine } from "react-icons/ri";
import { LiaUsersCogSolid } from "react-icons/lia";
import {
    FilePlus2,
    Route,
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import FormMitraTambah from "@/components/form/admin/tambah-master-page/tambah-mitra";
import FormSupirTambah from "@/components/form/admin/tambah-master-page/tambah-supir";
import FormRuteTambah from "@/components/form/admin/tambah-master-page/tambah-rute";
import FormUserTambah from "@/components/form/admin/tambah-master-page/tambah-user";

export default function TambahMasterAdmin(){    
    return(
        <div>
            <SiteHeader title="Tambah Data Master" icon={<FilePlus2 size={20}/>} />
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
                            <LiaUserCogSolid size={25}/> Form Tambah Data Supir
                        </CardTitle>
                        <Separator/>
                        <FormSupirTambah/>
                    </Card>  
                </TabsContent>
                <TabsContent value="mitra">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <LiaUsersCogSolid size={25}/> Form Tambah Data Mitra
                        </CardTitle>
                        <Separator/>
                        <FormMitraTambah/>
                    </Card>      
                </TabsContent>
                <TabsContent value="rute">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <Route/> Form Tambah Data Rute
                        </CardTitle>
                        <Separator/>
                        <FormRuteTambah/>
                    </Card>      
                </TabsContent>
                <TabsContent value="user">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <RiAccountPinCircleLine size={25}/> Form Tambah Data User
                        </CardTitle>
                        <Separator/>
                        <FormUserTambah/>
                    </Card>  
                </TabsContent>
            </Tabs>     
            </div>
            
        </div>
    )
}