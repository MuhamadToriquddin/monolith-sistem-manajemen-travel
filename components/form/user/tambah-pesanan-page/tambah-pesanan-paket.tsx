'use client'

import { FormSelectMitra } from "@/components/reusable/select/select-mitra"
import { FormSelectRute } from "@/components/reusable/select/select-rute"
import { FormSelectJamBerangkat } from "@/components/reusable/select/select-jam-berangkat"
import { Textarea } from "@/components/ui/textarea"
import { FormSelectTipePerjalanan } from "@/components/reusable/select/select-tipe-perjalanan"
import { DatePicker } from "@/components/reusable/select/datepicker"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { validationNumberInput } from "@/lib/helper-function/validation-number-input"
import { useMutation } from "@tanstack/react-query"
import queryClient from "@/lib/helper-function/queryclient"
import { z } from "zod"
import { toast } from "sonner"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { createPesanan } from "@/action/user/tambah-pesanan-page/create-pesanan"
import { pesananPaketFormValidation } from "@/lib/validation/user/tambah-pesanan-page/form-validation/pesanan-paket-form-validation"
import { pesananPaketSkemaValidation } from "@/lib/validation/user/tambah-pesanan-page/skema-validation/pesanan-paket-skema-validation"

export default function FormPesananPaketTambah() {
  const mutation = useMutation({
    mutationFn:createPesanan,
    onSuccess:(response)=> {
      if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-pesanan"]}) 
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
      resolver: zodResolver(pesananPaketFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        tanggal_berangkat:"",
        mitra_id: undefined,
        tipe_perjalanan:"",
        rute_id: undefined,
        fee_bayar:0,
        data:{
            nama_penerima:"",
            nomor_telp_penerima:"",
            nama_pengirim:"",
            nomor_telp_pengirim:"",
            alamat_tujuan:"",
            jam_berangkat:""
        },
        jumlah:1,
        potongan_harga:0,
        harga:0,
      }
  });
  const totalHarga = form.watch("harga")*form.watch("jumlah")-form.watch("potongan_harga")
  type paketForm = z.infer<typeof pesananPaketFormValidation>
  const onSubmit = async(data:paketForm) => {
    const dataPesanan = {
      ...data, jenis_pesanan:"paket",total_harga:totalHarga,
    }
    const result = pesananPaketSkemaValidation.safeParse(dataPesanan)
    
    if (!result.success){
      return
    } 

    const dataPost = {
      data:result.data,
      kode:"pkt"
    }
    mutation.mutate(dataPost)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
            <div className="grid grid-cols-2 space-y-3 gap-2">
              <DatePicker name="tanggal_berangkat" label="Tanggal Berangkat" control={form.control}/>
              <FormSelectMitra name="mitra_id" label="Order dari" control={form.control}/>
              <FormSelectRute name="rute_id" label="Rute" control={form.control}/>
              <FormSelectTipePerjalanan name="tipe_perjalanan" label="Tipe Perjalanan" control={form.control}/>  
            </div>
            <FormField
                control={form.control}
                name="fee_bayar"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Fee Bayar</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Masukkan fee bayar" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <div className="grid grid-cols-2 space-y-3 gap-2">
              <FormField
                  control={form.control}
                  name="data.nama_penerima"
                  render={({ field }) => (
                    <FormItem className="grid gap-2 group">
                      <FormLabel className="group-focus-within:text-primary">Nama Penerima</FormLabel>
                        <FormControl>
                          <Input type="text" placeholder="Isi nama penumpang" {...field} />
                        </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
              />
              <FormField
                control={form.control}
                name="data.nomor_telp_penerima"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Nomor Penerima</FormLabel>
                      <FormControl>
                        <Input type="number" className="mb-3" placeholder="Isi nomor telp" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                  control={form.control}
                  name="data.nama_pengirim"
                  render={({ field }) => (
                    <FormItem className="grid gap-2 group">
                      <FormLabel className="group-focus-within:text-primary">Nama Pengirim</FormLabel>
                        <FormControl>
                          <Input type="text" placeholder="Isi nama penumpang" {...field}  />
                        </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
              />
              <FormField
                control={form.control}
                name="data.nomor_telp_pengirim"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Nomor Pengirim</FormLabel>
                      <FormControl>
                        <Input type="number" className="mb-3" placeholder="Isi nomor telp" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="data.alamat_tujuan"
              render={({ field }) => (
                <FormItem className="grid gap-2 group">
                  <FormLabel className="group-focus-within:text-primary">Alamat Tujuan</FormLabel>
                    <FormControl>
                      <Textarea  placeholder="Isi alamat tujuan" {...field} />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-2">
              <FormSelectJamBerangkat name="data.jam_berangkat" label="Jam Berangkat" control={form.control}/>
              <FormField
                control={form.control}
                name="jumlah"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Jumlah Paket</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Isi nomor telp" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="harga"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Harga per Paket</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Isi nomor telp" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} />
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="potongan_harga"
                render={({ field }) => (
                  <FormItem className="grid gap-2 group">
                    <FormLabel className="group-focus-within:text-primary">Diskon</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Isi diskon" {...field} onChange={(e)=>field.onChange(validationNumberInput(e.target.value))} disabled={form.watch("harga") === 0}/>
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 place-items-start w-full my-6">
              <h1 className="font-semibold text-xl">Total Harga</h1>
              <p className="text-4xl">{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(totalHarga)}</p>
            </div>
            {/* tombol simpan */}
            <div className="flex justify-end pt-2">
              <AddButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
