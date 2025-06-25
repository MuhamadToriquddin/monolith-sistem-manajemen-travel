'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { FormSelectDanaMasuk } from "@/components/reusable/select/select-dana-masuk"
import { FormSelectDanaKeluar } from "@/components/reusable/select/select-dana-keluar"
import { FormSelectSupir } from "@/components/reusable/select/select-supir"
import { totalanSupirFormValidation } from "@/lib/validation/user/tambah-totalan-page/form-validation/totalan-supir-form-validation"
import { totalanSupirSkemaValidation } from "@/lib/validation/user/tambah-totalan-page/skema-validation/totalan-supir-skema-validation"
import { useMutation } from "@tanstack/react-query"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { toast } from "sonner"
import { createTotalan } from "@/action/user/tambah-totalan-page/create-totalan"
import { TypeOf, z } from "zod"

export default function FormTotalanSupirTambah() {
  const mutation = useMutation({
      mutationFn:createTotalan,
      onSuccess:(response)=> {
        if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-totalan-supir"]}) 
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
      resolver: zodResolver(totalanSupirFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        supir_id:undefined,
        dana_masuk:[],
        dana_keluar:[],
        gaji_supir:0,
      }
  });

  const laba_kotor = (form.watch("dana_masuk").reduce((sum,item)=> sum + Number(item.total_harga),0)) - (form.watch("dana_keluar").reduce((sum,item)=> sum + Number(item.total_harga),0))
  const laba_bersih = laba_kotor - form.watch("gaji_supir")
  const supir = form.watch("supir_id")
  type totalanForm = z.infer<typeof totalanSupirFormValidation>
  const onSubmit = async(data:totalanForm) => {
    const dataTotalan = {
      ...data,laba_kotor:laba_kotor,laba_bersih:laba_bersih
    }
    const result = totalanSupirSkemaValidation.safeParse(dataTotalan)
    if(!result.success) return

    const dataPost = {
      data:result.data,
      kode:"supir"
    }
    mutation.mutate(dataPost)
    // console.log(`ini data post :`, dataPost)
  };
  
  
  return (
    
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
          <div className="grid grid-cols-2 gap-2">
              <div className="border rounded-md p-3 text-sm">
                <p className="text-xs font-medium text-gray-500">Laba Kotor</p>
                <p className="font-semibold text-red-600">
                  Rp {laba_kotor ? laba_kotor.toLocaleString() : 0}
                </p>
              </div>
              <div className="border rounded-md p-3 text-sm">
                <p className="text-xs font-medium text-gray-500">Laba Bersih</p>
                <p className="font-semibold text-green-600">
                  Rp {laba_bersih ? laba_bersih.toLocaleString() : 0}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <FormSelectSupir name="supir_id" label="Supir" control={form.control}/>
              <FormField
                control={form.control}
                name="gaji_supir"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Gaji Supir</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Masukkan gaji supir" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormSelectDanaMasuk name="dana_masuk" label="Dana Masuk" control={form.control} supir={supir} disabled={!supir}/>
            <FormSelectDanaKeluar name="dana_keluar" label="Dana Keluar" control={form.control}/>
            <div className="flex justify-end pt-2">
              <AddButton/>
            </div>
          </form>
        </Form>
        </div>
      
  )
}
