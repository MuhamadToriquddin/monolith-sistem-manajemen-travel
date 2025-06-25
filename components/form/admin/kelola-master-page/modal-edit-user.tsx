'use client'

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CloseButton } from "@/components/reusable/button/close-button"
import { EditButton } from "@/components/reusable/button/edit-button"
import { FormSelectJenisRole } from "@/components/reusable/select/select-role"
import { TabelUser } from "@/lib/tipe/tipe-tabel"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { userFormValidation } from "@/lib/validation/admin/tambah-master-page/form-validation/user-form-validation"
import { editUserSkemaValidation } from "@/lib/validation/admin/kelola-master-page/skema-validation/user-skema-validation"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { z } from "zod"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { editMaster } from "@/action/admin/kelola-master-page/edit-master"

export default function FormModalUserEdit({closeEdit,selectedMaster}:{closeEdit:()=>void,selectedMaster:TabelUser}) {

  const mutation = useMutation({
    mutationFn:editMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        closeEdit()
        queryClient.invalidateQueries({queryKey:["data-user"]})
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
      resolver: zodResolver(userFormValidation), 
      mode: "onSubmit",
      defaultValues:{
        username:"",
        password:"",
        role:undefined
      }
  });

  useEffect(()=>{
    if (selectedMaster){
      form.reset({
        username:selectedMaster.username,
        password:"",
        role:selectedMaster.role, 
      })
    }
  },[form,selectedMaster])
  type userForm = z.infer<typeof userFormValidation>
  const onSubmit = async(data:userForm) => {
    
    const dataEdit = {
      ...data
    }

    const result = editUserSkemaValidation.safeParse(dataEdit)

    if(!result.success){
      console.log("Data tidak valid")
      return
    }
    
    const dataUpdate = {
      data: result.data,
      kode:"user"
    }

    mutation.mutate(dataUpdate)
    
  };
  return (
        <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3">
            <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
                <FormItem className="grid gap-2 group">
                <FormLabel className="group-focus-within:text-primary">Username</FormLabel>
                    <FormControl>
                    <Input type="text" placeholder="Masukkan username" {...field} />
                    </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
                <FormItem className="grid gap-2 group">
                <FormLabel className="group-focus-within:text-primary">Password Baru</FormLabel>
                    <FormControl>
                    <Input type="password" placeholder="Masukkan password" {...field}/>
                    </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormSelectJenisRole name="role" label="Role" control={form.control} />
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
