'use client'

import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { supirFormValidation } from "@/lib/validation/admin/tambah-master-page/form-validation/supir-form-validation"
import { supirSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/supir-skema-validation"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query"
import { createMaster } from "@/action/admin/tambah-master-page/create-master"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { z } from "zod"

export default function FormSupirTambah() {
  const mutation = useMutation({
    mutationFn:createMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-supir"]}) 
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
      resolver: zodResolver(supirFormValidation), 
      mode: "onSubmit",
      defaultValues:{
          nama_supir:"",
          nomor_telp:"",
          alamat:""
      }
  });
  type supirForm = z.infer<typeof supirFormValidation>
  const onSubmit = async(data:supirForm) => {
    const result = supirSkemaValidation.safeParse(data)

    if (!result.success){
      console.log("Data tidak valid")
      return
    } 
    const dataPost = {
      data:result.data,
      kode:"supir"
    }
    mutation.mutate(dataPost)
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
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
            
            <div className="flex justify-end pt-2">
              
              <AddButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
