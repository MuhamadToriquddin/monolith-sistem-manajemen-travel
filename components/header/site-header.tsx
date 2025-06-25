"use client"
import { Separator } from "@/components/ui/separator"
import { ReactNode } from "react"
import { useRouter } from "next/navigation"
import { logoutAction } from "@/action/logout/logout-action"
import LogoutButton from "../reusable/button/logout-button"

export function SiteHeader({title,icon}:{title:string,icon:ReactNode}) {
  const router = useRouter()
  const handleLogout = async ()=>{
    await logoutAction()
    
    router.push("/login")
    
  } 
  return (
    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        {icon}
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">{title}</h1>
      </div>
      <LogoutButton onClick={handleLogout} />
    </header>
  )
}
