"use client"

import { MdDeleteOutline } from "react-icons/md";
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const DeleteTriggerButton = ({onClick}:ButtonProps)=>{
    return(
        <div onClick={onClick} className=" font-normal text-xs text-red-500 flex gap-2  hover:bg-gray-200 w-full h-full p-2 items-center justify-center" >
          <MdDeleteOutline size={18}/>
        </div>
    )
}