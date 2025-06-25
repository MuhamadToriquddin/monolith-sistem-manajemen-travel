'use client'

import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddButton } from "@/components/reusable/button/add-button"
import { userFormValidation } from "@/lib/validation/admin/tambah-master-page/form-validation/user-form-validation"
import { userSkemaValidation } from "@/lib/validation/admin/tambah-master-page/skema-validation/user-skema-validation"
import { Input } from "@/components/ui/input";
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query"
import { createMaster } from "@/action/admin/tambah-master-page/create-master"
import queryClient from "@/lib/helper-function/queryclient"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import { redirect } from "next/navigation"
import { FormSelectJenisRole } from "@/components/reusable/select/select-role"
import { z } from "zod"

export default function FormUserTambah() {
  const mutation = useMutation({
    mutationFn:createMaster,
    onSuccess:(response)=> {
      if(response.status === 200){
        form.reset()
        queryClient.invalidateQueries({queryKey:["data-user"]})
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
      resolver: zodResolver(userFormValidation), 
      mode: "onSubmit",
      defaultValues:{
          username:"",
          password:"",
          role:undefined
      }
  });
  type userForm = z.infer<typeof userFormValidation>
  const onSubmit = async(data:userForm) => {
    const result = userSkemaValidation.safeParse(data)

    if (!result.success){
      console.log("Data tidak valid")
      return
    } 
    const dataPost = {
      data:result.data,
      kode:"user"
    }
    mutation.mutate(dataPost)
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
                    <FormLabel className="group-focus-within:text-primary">Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Masukkan password" {...field}/>
                      </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <FormSelectJenisRole name="role" label="Role" control={form.control} />
            
            <div className="flex justify-end pt-2">
              
              <AddButton/>
            </div>
          </form>
        </Form>
        </div>
  )
}
