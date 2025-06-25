'use client'

import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { totalanMitraFormValidation } from "@/lib/validation/user/tambah-totalan-page/form-validation/totalan-mitra-form-validation"
import { totalanMitraSkemaValidation } from "@/lib/validation/user/tambah-totalan-page/skema-validation/totalan-mitra-skema-validation"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { z } from "zod"
import { FormSelectMitra } from "@/components/reusable/select/select-mitra"
import { FormSelectJenisBayar } from "@/components/reusable/select/select-jenis-bayar"
import { createTotalan } from "@/action/user/tambah-totalan-page/create-totalan"

export default function FormTotalanMitraTambah() {
  const mutation = useMutation({
    mutationFn:createTotalan,
    onSuccess:(response)=> {
      if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-totalan-mitra"]}) 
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
      resolver: zodResolver(totalanMitraFormValidation), 
      mode: "onSubmit",
      defaultValues:{
          mitra_id:undefined,
          jenis_bayar:"",
          jumlah:0
      }
  });
  type totalanForm = z.infer<typeof totalanMitraFormValidation>
  const onSubmit = async(data:totalanForm) => {
    const result = totalanMitraSkemaValidation.safeParse(data)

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
              <FormSelectMitra name="mitra_id" label="Nama Mitra" control={form.control}/>
              <FormSelectJenisBayar name="jenis_bayar" label="Jenis Bayar" control={form.control}/>
              <FormField
                control={form.control}
                name="jumlah"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Jumlah</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Masukkan nomor telpon supir" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}/>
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
