"use client"

import { IoCloseCircleOutline } from "react-icons/io5";
import { ButtonProps } from "@/lib/tipe/tipe-button";

export const CancelTriggerButton = ({onClick}:ButtonProps)=>{
    return(
        <div onClick={onClick} className=" hover:bg-none appearance-none font-normal text-xs flex gap-2 text-red-600 hover:bg-gray-200 w-full h-full p-2 items-center justify-center " >
            <IoCloseCircleOutline size={18} />
        </div>
    )
}