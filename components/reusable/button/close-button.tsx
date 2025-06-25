"use client"

import { Button } from "@/components/ui/button"
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const CloseButton = ({onClick}:ButtonProps)=>{
    return(
        <Button 
        onClick={onClick}
        variant={"outline"}
        type={"button"}
        className="w-[80px] rounded-sm h-8 text-xs font-normal"
        > Tutup
        </Button>
    )
}