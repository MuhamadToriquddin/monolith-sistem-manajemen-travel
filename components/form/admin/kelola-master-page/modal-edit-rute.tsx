'use client'

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CloseButton } from "@/components/reusable/button/close-button"
import { EditButton } from "@/components/reusable/button/edit-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { z } from "zod"
import { ruteFormValidation } from "@/lib/validation/admin/tambah-master-page/form-validation/rute-form-validation"
import { editRuteSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/rute-skema-validation"
import { TabelRute } from "@/lib/tipe/tipe-tabel"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { editMaster } from "@/action/admin/kelola-master-page/edit-master"

export default function FormModalRuteEdit({closeEdit,selectedMaster}:{closeEdit:()=>void,selectedMaster:TabelRute}) {
  
  const mutation = useMutation({
    mutationFn:editMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        closeEdit()
        queryClient.invalidateQueries({queryKey:["data-rute"]})
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else if(response.status === 401){
        redirect("/login")
      }else if(response.status === 400){ 
        closeEdit()
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else{
        closeEdit()
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      }
    }
  })
  const form = useForm({ 
      resolver: zodResolver(ruteFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        asal: "",
        tujuan: "",
        jarak: 0,
        durasi: "",
        harga_paket: 0,
        harga_penumpang: 0,
        harga_drop: 0,
      }
  });

  useEffect(()=>{
    if (selectedMaster){
        
        const [asal,tujuan] = selectedMaster.nama_rute.split(" - ")
      form.reset({
        asal: asal,
        tujuan: tujuan,
        jarak: selectedMaster.jarak,
        durasi: selectedMaster.durasi,
        harga_paket: selectedMaster.harga_paket,
        harga_penumpang: selectedMaster.harga_penumpang,
        harga_drop:selectedMaster.harga_drop,
      })
    }
  },[form,selectedMaster])
  type ruteForm = z.infer<typeof ruteFormValidation>
  const onSubmit = async(data:ruteForm) => {
    
    const dataEdit = {
      ...data, id:selectedMaster.id
    }

    const result = editRuteSkemaValidation.safeParse(dataEdit)

    if(!result.success){
      console.log("Data tidak valid")
      return
    }
    
    const dataUpdate = {
      data: result.data,
      kode:"rute"
    }

    mutation.mutate(dataUpdate)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {/* asal rute */}
              <FormField
                control={form.control}
                name="asal"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Asal Rute</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="Masukkan asal rute" {...field} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* tujuan rute */}
              <FormField
                control={form.control}
                name="tujuan"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Tujuan Rute</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="Masukkan asal tujuan" {...field} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            {/* jarak tempuh */}
            <FormField
                control={form.control}
                name="jarak"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Jarak Tempuh</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="Masukkan jarak tempuh"  onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}  />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* durasi perjalanan */}
            <FormField
                control={form.control}
                name="durasi"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Durasi Perjalanan</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="Masukkan lama durasi perjalanan" {...field} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* harga paket */}
            <FormField
                control={form.control}
                name="harga_paket"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Harga Paket</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="Masukkan harga paket minimal"  onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}  />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* harga penumpang */}
            <FormField
                control={form.control}
                name="harga_penumpang"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Harga Penumpang</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="Masukkan harga penumpang minimal"  onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}  />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* harga drop */}
            <FormField
                control={form.control}
                name="harga_drop"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Harga Drop</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="Masukkan harga drop minimal"  onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}  />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <div className="flex justify-between pt-2">
                <CloseButton onClick={closeEdit}/>
              <EditButton/>
            </div>
          </form>
        </Form>
        </div>
      
  )
}
