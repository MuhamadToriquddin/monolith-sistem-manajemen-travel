"use client"

import { Button } from "@/components/ui/button"
import { ButtonProps } from "@/lib/tipe/tipe-button";

export const CancelButton = ({onClick,disabled}:ButtonProps)=>{
    return(
        <Button 
        onClick={onClick}
        disabled={disabled}
        type={"submit"}
        className="bg-red-500 hover:bg-red-400 w-[80px] rounded-sm hover:text-white h-8 text-xs font-normal"
        > Batal
        </Button>
    )
}