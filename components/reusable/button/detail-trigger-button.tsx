"use client"

import { Eye } from "lucide-react"
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const DetailTriggerButton = ({onClick}:ButtonProps)=>{
    return(
        <button className="hover:bg-none appearance-none font-normal text-xs flex gap-2 text-gray-600  w-full h-full p-2 items-center justify-center">
          <Eye onClick={onClick} size={20} />
        </button>
    )
}