"use client"

import { CheckCircle } from "lucide-react"
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const CompleteTriggerButton = ({onClick}:ButtonProps)=>{
    return(
        <button onClick={onClick} className=" hover:bg-none appearance-none font-normal text-xs flex gap-2 text-green-600 hover:bg-gray-200 w-full h-full p-2 items-center justify-center " >
            <CheckCircle size={15} />
        </button>
    )
}