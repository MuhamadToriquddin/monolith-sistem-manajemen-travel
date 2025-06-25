"use client"

import { FaMoneyBillTransfer } from "react-icons/fa6";
import { BiTrip } from "react-icons/bi";
import {
    Calculator
  } from "lucide-react"
import { SiteHeader } from "@/components/header/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardTitle } from "@/components/ui/card";
import FormTotalanMitraTambah from "@/components/form/user/tambah-totalan-page/tambah-totalan-mitra";
import FormTotalanSupirTambah from "@/components/form/user/tambah-totalan-page/tambah-totalan-supir";
import { Separator } from "@/components/ui/separator";

export default function TambahTotalanUser(){  
     
    return(
        <div>
            <SiteHeader title="Tambah Totalan" icon={<Calculator size={20}/>} />
            <div className="p-5">
            <Tabs defaultValue="supir" >
                <TabsList className="">
                    <TabsTrigger value="supir" className="text-xs w-[100px] font-semibold">Supir</TabsTrigger>
                    <TabsTrigger value="mitra" className="text-xs w-[100px] font-semibold">Mitra</TabsTrigger>
                </TabsList>
                <TabsContent value="supir">
                    <Card className="p-5">  
                        <CardTitle className="flex justify-center items-center gap-2">
                            <BiTrip size={25}/> Form Tambah Totalan Supir
                        </CardTitle>
                        <Separator/>
                        <FormTotalanSupirTambah/>
                    </Card>  
                </TabsContent>
                <TabsContent value="mitra">
                    <Card className="p-5">
                        <CardTitle className="flex justify-center items-center gap-2">
                            <FaMoneyBillTransfer size={25}/> Form Tambah Totalan Mitra
                        </CardTitle>
                        <Separator/>
                        <FormTotalanMitraTambah />
                    </Card>      
                </TabsContent>
            </Tabs>     
            </div>
            
        </div>
    )
}