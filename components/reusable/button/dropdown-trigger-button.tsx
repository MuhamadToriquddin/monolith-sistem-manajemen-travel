"use client"

import { MoreHorizontal } from "lucide-react"
import { DialogTrigger } from "@/components/ui/dialog"

export const DropdownTriggerButton = ()=>{
    return(
        <DialogTrigger>
        <div>
            <MoreHorizontal size={20} />
        </div>
        </DialogTrigger>
    )
}