'use client'

import { FormSelectMitra } from "@/components/reusable/select/select-mitra"
import { CloseButton } from "@/components/reusable/button/close-button"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { useMutation } from "@tanstack/react-query"
import { z } from "zod"
import queryClient from "@/lib/helper-function/queryclient"
import { toast } from "sonner"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { FormSelectSupir } from "@/components/reusable/select/select-supir"
import { CompleteButton } from "@/components/reusable/button/complete-button"
import { completePesanan } from "@/action/user/kelola-pesanan-page/complete-pesanan"
import { completeFormValidation } from "@/lib/validation/user/kelola-pesanan-page/form-validation/complete-form-validation"
import { completeSkemaValidation } from "@/lib/validation/user/kelola-pesanan-page/skema-validation/complete-skema-validation"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"

export default function FormPesananPenumpangComplete({selectedMaster,close}:{selectedMaster:TabelPesananPenumpang,close:()=>void}) {
  const mutation = useMutation({
    mutationFn:completePesanan,
    onSuccess:(response)=> {
      if(response.status === 200){
        close()
        queryClient.invalidateQueries({queryKey:["data-pesanan"]})
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else if(response.status === 401){
        redirect("/login")
      }else if(response.status === 400){ 
        close()
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      } else{
        close()
        toast(
          <ResponseToast description={response.message} kode_status={response.status}/>
        )
      }
    }
  })
  const form = useForm({ 
      resolver: zodResolver(completeFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        mitra_id_tagih:undefined,
        fee_tagih:0,
        supir_id:undefined
      }
  });
  const disabledSupir = form.watch("mitra_id_tagih") !== 1
  type completeForm = z.infer<typeof completeFormValidation>
  const onSubmit = async(data:completeForm) => {
    const dataComplete = {
      ...data, 
      pesanan_id:selectedMaster.id, 
      fee_bayar:selectedMaster.fee_bayar,
      mitra_id_bayar:selectedMaster.mitra_id,
      total_harga:selectedMaster.total_harga
    }
    const result = completeSkemaValidation.safeParse(dataComplete)
    
    if (!result.success){
      return
    } 
    
    const dataPost = {
      data:result.data,
      kode:"pnp"
    }
    console.log(dataPost)
    mutation.mutate(dataPost)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
            {/* input mitra */}
            <FormSelectMitra name="mitra_id_tagih" label="Mitra handle" control={form.control}/>
            {/* input fee tagih */}
            <FormField
              control={form.control}
              name="fee_tagih"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Fee tagih</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Masukkan fee tagih" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))}/>
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* input supir */}
            <FormSelectSupir name="supir_id" label="Supir" control={form.control} disabled={disabledSupir}/>
            
            {/* tombol simpan */}
            <div className="flex justify-between pt-2">
              <CloseButton onClick={close}/>
              <CompleteButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
