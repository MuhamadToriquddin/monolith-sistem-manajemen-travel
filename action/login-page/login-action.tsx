"use server"

import prisma from "@/lib/helper-function/prisma";
import { loginSkemaValidation } from "@/lib/validation/login/skema-validation/login-skema-validation";
import { signToken } from "@/lib/helper-function/auth";
import { cookies } from "next/headers";

export async function loginAction({data}:{data:any}){
  const cookieStore = await cookies()
  
  const validateData = loginSkemaValidation.safeParse(data)
  if(!validateData.success){
    return {status:400,message:`Data tidak valid`}
  }

  try {
    const user = await prisma.user.findUnique({
        where:{
            username:validateData.data.username
        }
    })
    
    if (!user){
        return {status:401,message:`username atau password salah`} 
    }

    const isPassValid = user.password === validateData.data.password
    
    if(!isPassValid){
      return {status:401,message:`username atau password salah`} 
    }
    
    const token = signToken({
      username: user.username,
      role: user.role
    })

    cookieStore.set('token',token,{
      httpOnly:true,
      path:'/',
      maxAge:60 * 60 * 24 * 7,
      sameSite:'lax'
    })
    return {status:200,role:user.role,message:`Selamat datang ${user.username}`};
  } catch (error:any) {
    return {status:500,message:`Login gagal`} 
  }
}
