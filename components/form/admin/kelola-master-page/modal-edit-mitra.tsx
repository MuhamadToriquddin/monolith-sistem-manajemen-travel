'use client'

import { useEffect } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CloseButton } from "@/components/reusable/button/close-button"
import { EditButton } from "@/components/reusable/button/edit-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { mitraFormValidation } from "@/lib/validation/admin/kelola-master-page/form-validation/edit-mitra-form-validation"
import { editMitraSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/edit-mitra-skema-validation"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { editMaster } from "@/action/admin/kelola-master-page/edit-master"
import { TabelMitra } from "@/lib/tipe/tipe-tabel"

export default function FormModalMitraEdit({closeEdit,selectedMaster}:{closeEdit:()=>void,selectedMaster:TabelMitra}) {

  const mutation = useMutation({
    mutationFn:editMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        closeEdit()
        queryClient.invalidateQueries({queryKey:["data-mitra"]})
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
      resolver: zodResolver(mitraFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        nama_mitra:"",
        nomor_telp:"",
        alamat:"",
        nomor_rekening:""
      }
  });

  useEffect(()=>{
    if(selectedMaster){
      form.reset({
        nama_mitra:selectedMaster.nama_mitra,
        nomor_telp:selectedMaster.nomor_telp,
        alamat:selectedMaster.alamat,
        nomor_rekening:selectedMaster.nomor_rekening
      })
    }
    
  },[form,selectedMaster])
  
  type mitraForm = z.infer<typeof mitraFormValidation>

  const onSubmit = async(data:mitraForm) => {
    
    const dataEdit = {
      ...data, id:selectedMaster.id
    }

    const result = editMitraSkemaValidation.safeParse(dataEdit)

    if(!result.success){
      console.log("Data tidak valid")
      return
    }
    
    const dataUpdate = {
      data: result.data,
      kode:"mitra"
    }

    mutation.mutate(dataUpdate)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
            {/* input mitra */}
            <FormField
              control={form.control}
              name="nama_mitra"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Nama Mitra</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Masukkan nama mitra" {...field} />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* input nomor telp */}
            <FormField
              control={form.control}
              name="nomor_telp"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Nomor Telp</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Masukkan nomor telpon mitra" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}/>
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* input alamat */}
            <FormField
              control={form.control}
              name="alamat"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Alamat</FormLabel>
                    <FormControl>
                      <Input {...field} type="text" placeholder="Masukkan alamat mitra"  />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* input nomor rekening */}
            <FormField
              control={form.control}
              name="nomor_rekening"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Nomor Rekening</FormLabel>
                    <FormControl>
                      <Input {...field} type="text" placeholder="Masukkan nomor rekening mitra" onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}  />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* tombol simpan */}
            <div className="flex justify-between pt-2">
              <CloseButton onClick={closeEdit}/>
              <EditButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
