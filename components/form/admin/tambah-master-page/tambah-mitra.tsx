'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { useMutation } from "@tanstack/react-query"
import queryClient from "@/lib/helper-function/queryclient"
import { toast } from "sonner"
import { createMaster } from "@/action/admin/tambah-master-page/create-master"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { mitraFormValidation } from "@/lib/validation/admin/kelola-master-page/form-validation/edit-mitra-form-validation"
import { mitraSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/mitra-skema-validation"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"

export default function FormMitraTambah() {
  const mutation = useMutation({
    mutationFn:createMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-mitra"]})
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else if(response.status === 401){
        redirect("/login")
      }else if(response.status === 400){ 
        form.reset()
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else{
        form.reset()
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
          nama_mitra: "",
          nomor_telp: "",
          alamat: "",
          nomor_rekening:"",
      }
  });
  type mitraForm = z.infer<typeof mitraFormValidation>
  const onSubmit = async(data:mitraForm) => {
    const result = mitraSkemaValidation.safeParse(data)
    
    if (!result.success){
      console.log("Data tidak valid")
      return
    } 

    const dataPost = {
      data:result.data,
      kode:"mitra"
    }
    mutation.mutate(dataPost)
    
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
                      <Input {...field} type="text" placeholder="Masukkan nomor rekening mitra"   />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* tombol simpan */}
            <div className="flex justify-end pt-2">
              <AddButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
