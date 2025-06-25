"use client"

import { Button } from "@/components/ui/button"
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const CompleteButton = ({onClick,disabled}:ButtonProps)=>{
    return(
        <Button 
        onClick={onClick}
        type={"submit"}
        disabled={disabled}
        className="bg-green-500 hover:bg-green-400 w-[80px] rounded-sm hover:text-white h-8 text-xs font-normal"
        > Selesai
        </Button>
    )
}