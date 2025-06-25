"use client"

import { Button } from "@/components/ui/button"
import { z } from "zod"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form,FormField,FormItem,FormLabel,FormMessage, FormControl } from "@/components/ui/form";
import { loginFormValidation } from "@/lib/validation/login/form-validation/login-form-validation"
import { loginSkemaValidation } from "@/lib/validation/login/skema-validation/login-skema-validation"
import { useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { loginAction } from "@/action/login-page/login-action"
import { toast } from "sonner"
import { ResponseToast } from "@/components/reusable/toast/response-toast"

export function LoginForm() {
  const router = useRouter()
  const mutation = useMutation({
    mutationFn:loginAction,
    onSuccess:(response)=>{
      if(response.status === 200){
        if (response.role === "user") {
        router.push("/user/dashboard");
        toast(
          <ResponseToast description={response.message || ""} kode_status={response.status}/>
        )
      } else if (response.role === "admin") {
        router.push("/admin/dashboard");
        toast(
          <ResponseToast description={response.message || ""} kode_status={response.status}/>
        )
      } else {
        router.push("/login");
      }
      } else if(response.status === 400){
        toast(
          <ResponseToast description={response.message || ""} kode_status={response.status}/>
        )
      } else if(response.status === 500){
        toast(
          <ResponseToast description={response.message || ""} kode_status={response.status}/>
        )
      }
    }
  })
  const form = useForm({ 
    resolver: zodResolver(loginFormValidation), 
    mode: "onSubmit",
    defaultValues:{
        username:"",
        password:"",
    }
    });
    type loginForm = z.infer<typeof loginFormValidation>
    const onSubmit = async(data:loginForm) => {
      const result = loginSkemaValidation.safeParse(data)
  
      if(!result.success){
        console.log("Data tidak valid")
        return
      }
      const dataPost = {
        username: result.data.username,
        password: result.data.password
      }
      
      mutation.mutate({data:dataPost})
      
    };
  return (
    <div className={"flex flex-col"} >
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription className="text-xs">
            Masukkan username dan password untuk masuk ke sistem
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-3 ">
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
                            <Input type="password" placeholder="Masukkan password" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />    
            <div className=" w-full bg-amber-200">
            <Button className="w-full px-5" type="submit" variant={"default"}>Login</Button>
            </div>
            </form>
            </Form>
          
        </CardContent>
      </Card>
    </div>
  )
}
