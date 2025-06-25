'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { ReactNode } from "react"

interface formModal{
    isOpen:boolean,
    closeOpen:(value:boolean)=>void,
    title:string,
    description:string,
    form?:ReactNode
}

export default function FormModal({isOpen,closeOpen,title,description,form}:formModal) {

  return (
    <Dialog open={isOpen} onOpenChange={closeOpen}>
      
      <DialogContent className="w-auto max-h-11/12 min-w-[500px] p-4 overflow-y-scroll ">
      <DialogHeader>
          <DialogTitle className="text-md">{title}</DialogTitle>
          <DialogDescription className="text-xs">
            {description}
          </DialogDescription>
      </DialogHeader>
        {form}
      </DialogContent>
    </Dialog>
  )
}
