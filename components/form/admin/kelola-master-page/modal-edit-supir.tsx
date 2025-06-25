'use client'

import { z } from "zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CloseButton } from "@/components/reusable/button/close-button"
import { EditButton } from "@/components/reusable/button/edit-button"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { supirFormValidation } from "@/lib/validation/admin/tambah-master-page/form-validation/supir-form-validation"
import { editSupirSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/supir-skema-validation"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { editMaster } from "@/action/admin/kelola-master-page/edit-master"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { TabelSupir } from "@/lib/tipe/tipe-tabel"

export default function FormModalSupirEdit({closeEdit,selectedMaster}:{closeEdit:()=>void,selectedMaster:TabelSupir}) {

  const mutation = useMutation({
    mutationFn:editMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        closeEdit()
        queryClient.invalidateQueries({queryKey:["data-supir"]})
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
      resolver: zodResolver(supirFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        nama_supir:"",
        nomor_telp:"",
        alamat:"",
      }
  });

  useEffect(()=>{
    if (selectedMaster){
        
      form.reset({
        nama_supir:selectedMaster.nama_supir,
        nomor_telp:selectedMaster.nomor_telp,
        alamat:selectedMaster.alamat, 
      })
    }
  },[form,selectedMaster])
  type supirForm = z.infer<typeof supirFormValidation>
  const onSubmit = async(data:supirForm) => {
    
    const dataEdit = {
      ...data, id:selectedMaster.id
    }
    
    const result = editSupirSkemaValidation.safeParse(dataEdit)

    if(!result.success){
      console.log("Data tidak valid")
      return
    }
    
    const dataUpdate = {
      data: result.data,
      kode:"supir"
    }

    mutation.mutate(dataUpdate)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <FormField
              control={form.control}
              name="nama_supir"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Nama Supir</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Masukkan nama supir" {...field} />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nomor_telp"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Nomor Telp</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Masukkan nomor telpon supir" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}/>
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          <FormField
              control={form.control}
              name="alamat"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Alamat</FormLabel>
                    <FormControl>
                      <Input {...field} type="text" placeholder="Masukkan alamat supir"  />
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
