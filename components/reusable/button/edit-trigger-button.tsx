"use client"

import { FaRegEdit } from "react-icons/fa";
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const EditTriggerButton = ({onClick}:ButtonProps)=>{
    return(
        <button type="button" onClick={onClick} className="hover:bg-none appearance-none font-normal text-xs flex gap-2 text-yellow-600 hover:bg-gray-200 w-full h-full p-2 items-center justify-center " >
          <FaRegEdit size={15}/> 
        </button>
    )
}